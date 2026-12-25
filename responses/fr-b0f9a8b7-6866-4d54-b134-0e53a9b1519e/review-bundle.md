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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-6cdacea7-f4b5-4295-a551-03a72101e339

- inputSha256: `38638562863b295af320d4c99b290d08a820c72e1724207b8fb1b858e7e36a41`
- dependencyDigests: `{"lk-be0d4e74-5566-4289-8279-f42201c4ea8a": "254ab1051b184d602afd92c7ef198e7168dd06e346fc9f0e1845c3f9dd85e263"}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cdacea7-f4b5-4295-a551-03a72101e339","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, third and fourth paragraphs (version from 1 January 2025): in derogation from the former-annex rule, double-walled tanks built before 1 January 2025 meet the rules on monitored penetrations below liquid level from the first general inspection after 1 January 2026, or a bund is provided instead; private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau."}],"actor":{"text":"Operator of a double-walled fixed tank built before 1 January 2025 to which annex 5.17.2 applies, and the expert who carries out its general inspection.","evidenceIds":["e5"]},"action":{"text":"From the first general inspection after 1 January 2026, the tank meets the annex 5.17.2 rules on monitored penetrations below liquid level, or a bund is provided instead.","evidenceIds":["e5"]},"conditions":[{"text":"Point 1 (general part) of annex 5.17.2, quoted as context: in double-walled tanks all connections go through the roof or top; where a connection below liquid level is unavoidable it must be a monitored penetration, built double-walled with the interspace connected to the tank's or a separate leak-detection system, with an alarm signal and automatic closing of the valve in the suction line when a leak is detected.","evidenceIds":["e2"]},{"text":"Applies only to double-walled tanks built before 1 January 2025, in derogation from the rule that such tanks meet the annex as it applied before that date.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of making penetrations below liquid level monitored, a bund (inkuiping) may be provided.","evidenceIds":["e5"]},{"text":"Private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level.","evidenceIds":["e6"]}],"timing":[{"text":"From the first general inspection after 1 January 2026; annex version from 1 January 2025.","evidenceIds":["e5","e1"]}],"quantities":[{"text":"Private heating-oil tanks: content of less than 5,000 kg.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","e2 is quoted from point 1 (general part) of annex 5.17.2, not from point 6; it gives the substantive rule on monitored penetrations to which the point 6 catch-up and exemption refer. What a 'general inspection' (algemeen onderzoek) is, and when it falls due, follow from the articles of the chapter that applies to the tank, not read for this record. The fourth paragraph of point 6 does not say whether the private-tank exemption is limited to tanks built before 1 January 2025.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d, itself split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), this record states only the point 6 catch-up for double-walled tanks built before 1 January 2025 with the bund alternative and the private heating-oil exemption; the point 1 rule that openings and connections of private heating-oil tanks under 5,000 kg are placed above the maximum fuel level belongs to the annex version for tanks built from 1 January 2025 and is stated in lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e5","e6"],"note":"Atomic successor: point 6 catch-up of monitored penetrations for double-walled tanks built before 2025, with the bund alternative and the private heating-oil exemption."},{"type":"EXCEPTION_TO","target":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","evidenceIds":["e5"],"note":"'In afwijking van het vorige lid': derogates from the rule that tanks built before 1 January 2025 meet the former annex."}]}
```

## lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110

- inputSha256: `2bbe50decf24f8c924ad7bec6d414a1d80b4bc38d3edbb3d75fe04b4ce4c83b0`
- dependencyDigests: `{"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-2147d7cf2eaaf65aa637389c (context), flemish-vlarem-ii-1995/p-d1a60f2fc07852e24641927f (cited), flemish-vlarem-ii-1995/p-7101ff7e8ad4340e1dcf302c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2.3 and 3.4 (inspection of hydrocarbon separators, version from 1 January 2025), binding through art. 4.2.3bis.5 on every hydrocarbon separator imposed in the environmental permit and through the tank articles that refer to the annex: without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon separator is inspected under art. 4.2.3bis.4 (the operator inspects it at least every three months and keeps a logbook of the inspections, unless it has an alarm system) and the periodic-control terms of the decree; single-walled separators undergo, at least every six years during the limited inspection, an internal inspection by an expert of their general condition and tightness under a code of good practice, from which double-walled separators with audible leak detection, an automatic shut-off valve and an alarm system are exempt; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1a60f2fc07852e24641927f","versionStart":"2019-10-01","quote":"Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"4° KWS-afscheiders zijn uitgerust met een alarmsysteem."}],"actor":{"text":"Operator of a classified installation or activity with a hydrocarbon separator imposed as a condition in its environmental permit (art. 4.2.3bis.1 with art. 4.2.3bis.5), including a tank installation whose liquid-tight areas drain through a hydrocarbon separator; art. 4.2.3bis.4 names the operator, point 3.2.3 is worded in the passive.","evidenceIds":["e12","e13","e14","e7","e8"]},"action":{"text":"Has the separator inspected under art. 4.2.3bis.4 (own inspection at least every three months with an inspection logbook, unless the separator has an alarm system) and, if single-walled, internally inspected by an expert at least every six years during the limited inspection.","evidenceIds":["e7","e14","e8"]},"conditions":[{"text":"Scope: section 4.2.3bis applies to hydrocarbon separators imposed as a condition in the environmental permit for the classified installation or activity, and art. 4.2.3bis.5 requires such a separator to comply with annex 5.17.7.","evidenceIds":["e12","e13"]},{"text":"Inspection follows art. 4.2.3bis.4 and the periodic-control terms of the decree; art. 4.2.3bis.4 requires the operator, to monitor the proper working of the separator, to inspect it at least every three months and keep a logbook of the inspections.","evidenceIds":["e7","e14"]},{"text":"Single-walled separators get an internal inspection of general condition and tightness by an expert, under a code of good practice, during the limited inspection at least every six years.","evidenceIds":["e8"]}],"exceptions":[{"text":"Double-walled separators with an audible leak detection, an automatic valve and an alarm system are exempt from the internal inspection.","evidenceIds":["e8"]},{"text":"Art. 4.2.3bis.4: the three-monthly operator inspection and its logbook do not apply if the separator has an alarm system; point 3.2.2, 4° of the annex lists an alarm system among the matters taken into account at installation.","evidenceIds":["e14","e15"]},{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Operator inspection at least every three months (art. 4.2.3bis.4), unless the separator has an alarm system.","evidenceIds":["e14"]},{"text":"Internal inspection at least every six years for single-walled separators.","evidenceIds":["e8"]},{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Three months.","evidenceIds":["e14"]},{"text":"Six years.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Two routes of application: (1) art. 4.2.3bis.5 (version from 1 January 2025, inserted by art. 2 of the decree of 6 September 2024, archived as flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06) requires the hydrocarbon separator to comply with annex 5.17.7, and art. 4.2.3bis.1 makes section 4.2.3bis apply to every hydrocarbon separator imposed as a condition in the environmental permit of a classified installation or activity, whether or not it serves a tank installation; (2) the articles of chapter 5.6, section 5.17.4 and chapter 6.5 that refer to the annex for tank installations. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-4f4973c4c515cbeca71bb1be) lists art. 4.2.3bis.5 as '4.2.3bis.5. (01/01/2025 - ...)'. For the tank route, much of the annex text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Arts. 4.2.3bis.1-4.2.3bis.4 (scope, sizing, cleaning and the three-monthly operator inspection) are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2. Annex 5.3.2 points 52-53 were not re-read. The six-yearly internal inspection sits in 'the limited inspection' (het beperkte onderzoek), whose own interval depends on the tank regime; how that reference works for a permit-imposed separator that does not serve a tank installation is not established. Point 3.2.2 lists among the matters taken into account at installation '4° KWS-afscheiders zijn uitgerust met een alarmsysteem', while art. 4.2.3bis.4 lifts the three-monthly inspection and logbook for a separator with an alarm system; how the annex's reference to art. 4.2.3bis.4 operates for a separator fitted with that alarm is not established.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the inspection of the separator, the six-yearly internal inspection and the double-walled exemption (point 3.2.3) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) found the actor limited to tank installations, the record now cites art. 4.2.3bis.1 and art. 4.2.3bis.5 as the scope basis (every separator imposed in the environmental permit), states the content of art. 4.2.3bis.4 to which point 3.2.3 refers, and links lk-6dae2550 instead of saying art. 4.2.3bis was not re-read. Quotations checked against the archived Codex text (lines 30240, 30249, 41315, 43393).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e7","e8"],"note":"Atomic successor: inspection and the double-walled exemption (point 3.2.3)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e7","e14"],"note":"Point 3.2.3 inspection follows art. 4.2.3bis.4, which lk-6dae2550 states with the scope of section 4.2.3bis."}]}
```

## lk-7c116ee8-0535-4e52-ac77-f2994619d011

- inputSha256: `64d93ddb11feb3adce16883711fe65f0f40daccdb58b98c53ce3699d78d3115b`
- dependencyDigests: `{"lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50": "e3afe68afa6ccb2f9293df50f7dc885fa330249a8716cc663d7e4926eddc40e1", "lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56": "ee5cd23164e7b5bda0ed4329b3219109e457d777d72ebe7531f1a4c27d799fe5"}`
- passages: flemish-vlarem-ii-1995/p-494c4c0c513b9ebdd58bcef6 (context), flemish-vlarem-ii-1995/p-406a8c8321bf296eb0375225 (cited), flemish-vlarem-ii-1995/p-7092161ec63f90199ddea7d5 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7c116ee8-0535-4e52-ac77-f2994619d011","kind":"obligation","title":"VLAREM II art. 5.6.1.3.2 (version from 1 June 2015; section 5.6.1, above-ground storage of flammable liquids, rubric 6.4): fixed tanks are built according to annex 5.17.2; the construction rules do not apply to existing tanks (art. 5.6.1.3.17) or to tanks first classified on 1 June 2015 (art. 5.6.1.3.18), but replacement tanks must meet them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-406a8c8321bf296eb0375225","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.2. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-406a8c8321bf296eb0375225","versionStart":"2015-06-01","quote":"De vaste houders worden gebouwd volgens bijlage 5.17.2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 (the article is worded in the passive and names no builder).","evidenceIds":["e3","e2"]},"action":{"text":"Has fixed tanks built according to annex 5.17.2.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e3"]},{"text":"Applies to the fixed tanks of the store; subsection 5.6.1.3 concerns storage in above-ground tanks.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.3.17 § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending; tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection; tanks notified before 1 July 1993 under title I of VLAREM): the provisions of the section on the construction and installation of the tanks do not apply to them (§ 2); a replacement tank meets all rules of the chapter except the separation distances (§ 5).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Above-ground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date: the section's provisions on the construction and installation of the tanks do not apply (art. 5.6.1.3.18 § 1); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.2 and 5.6.1.1.1 as '01/06/2015 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42): this record states art. 5.6.1.3.2 only; the six paragraphs of art. 5.6.1.3.6 are stated in lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f, lk-fad4db37-a539-403d-b13a-65f742923bd3, lk-2a894660-847c-4cfe-8a49-cebc8a0efa99, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988, lk-b2ee843e-4329-4339-8ce2-262e465bca76, lk-a9f72c59-4474-41b8-b682-dc5b8f922080. The content of annex 5.17.2 is not restated: point 1 of the annex (construction and construction check under Belgian or European standards or another code accepted by an expert, and the manhole requirements for tanks built from 1 January 2025) is stated in lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50; the annex's example drawings were not archived.","Whether a store is classified under rubric 6.4, and in which class, follows the rubric 6.4 record (lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56); liquid fuels labelled GHS02 are classified under rubric 17.3 instead (lk-220d70e6-d147-496a-839b-95f0be4b5c32) and fall under chapter 5.17. Whether a particular depot, yard or site tank is classified is not concluded here.","Art. 5.6.1.3.18 § 7 (tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3) was read and is not claimed; art. 5.6.1.3.18 §§ 1, 4 and 7 are also stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc.","For Flie: a construction company may be the contractor that builds a bund or tank foundation; Flie may hold the related documents as the company's own records but must not decide that a threshold is met or that the work complies.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.2 (fixed tanks built to annex 5.17.2)."},{"type":"DEPENDS_ON","target":"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56","evidenceIds":["e3"],"note":"Scope is rubric 6.4 (art. 5.6.1.1.1 § 1); whether and in which class a store is classified is stated in the rubric 6.4 record."},{"type":"DEPENDS_ON","target":"lk-3838cabb-89b5-4db1-84d9-0f97d9e12e50","evidenceIds":["e2"],"note":"Art. 5.6.1.3.2 refers to annex 5.17.2, whose point 1 is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4","e1"],"note":"Latest start among the quoted parts: art. 5.6.1.3.17 on existing tanks is archived in the version from 1 October 2019. VLAREM II art. 5.6.1.3.2, which sends builders of fixed tanks to annex 5.17.2, itself dates from 1 June 2015 and art. 5.6.1.3.18 from 23 February 2017, so the duty applied earlier. The content of annex 5.17.2 is not stated here: its archived version starts on 1 January 2025 and covers tanks built from that day; tanks built earlier follow the former annex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-89cb50ab-75fa-4001-ae1b-076790a38d5b

- inputSha256: `8c8a4ec2926e6eecb1b9c486414cae6d8c2bbe0a679d02c3b5e0bf9604d13ae0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ada0f334b0bfda3e43f2c72b (context), flemish-vlarem-ii-1995/p-1d79e3cfab5097dc64ab6660 (cited), flemish-vlarem-ii-1995/p-39d07117689ee416171611be (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89cb50ab-75fa-4001-ae1b-076790a38d5b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 9 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d79e3cfab5097dc64ab6660","versionStart":"2019-10-01","quote":"Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e6","e7"]},"action":{"text":"Does not fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Art. 5.6.2.1.3 § 3 (fuel dispensing installations for motor vehicles, rubric 6.5, version from 1 June 2015) states the same prohibition for those installations; it is not claimed here.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 9 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.7 § 9 (no simultaneous filling of LPG and diesel or petrol tanks)."}]}
```

## lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c

- inputSha256: `4d11c9d6d9975ca49dfc1e1079f67a3e45303ba9b58a0dcd1ba6b7ba21e10970`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c00852eac63ef2dc62405329 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-74b99b8f8db05b4d46d67a22 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-3e857962f3142980f4ed4818 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-cf1c83f46003809e659f3c55 (context), flemish-vlarem-ii-1995/p-f401d51052aba3bdf5c5faac (cited), flemish-vlarem-ii-1995/p-97b518794857b1f03b30c4d3 (context), flemish-vlarem-ii-1995/p-17a64a5ff032853ff8f46f04 (context), flemish-vlarem-ii-1995/p-10a22a0672646e788f6c412d (cited), flemish-vlarem-ii-1995/p-92258e43f5ff47c7fb951c34 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3, § 1 (dewatering technically necessary for works or utilities, subrubric 53.2, version from 8 April 2025): to limit the effect of the dewatering on the groundwater reserve as far as possible, a dewatering cascade is applied with the following steps in order of priority: 1 limiting the extracted volume of dewatering water (§ 2), 2 useful use of dewatering water (§ 3), 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer (§ 4), 4 discharge into the public sewer (§ 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"ART 24. (vanaf 2025-04-08)"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-74b99b8f8db05b4d46d67a22","versionStart":"2025-04-08","quote":"Art. 5.53.6.1.3. §1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e12","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"8 april 2025"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f401d51052aba3bdf5c5faac","versionStart":"2025-04-08","quote":"ART 6.9.1.4. (vanaf 2025-04-08)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10a22a0672646e788f6c412d","versionStart":"2025-04-08","quote":"§3. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, worden, in volgorde van prioritering, de volgende stappen toegepast:\n1° het beperken van het onttrokken volume bemalingswater;\n2° het nuttige gebruik van bemalingswater;\n3° het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater;\n4° het lozen van bemalingswater in de openbare riolering."}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification. The paragraph is worded in the passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Applies the dewatering cascade, taking the steps in order of priority: first limiting the extracted volume of dewatering water, then useful use, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and only as step 4 discharge into the public sewer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classes of subrubric 53.2 are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","evidenceIds":["e1"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, must be considered as a whole under the definition of environmental-technical unit (art. 1.1.2), not the flow of a single extraction, pump or well.","evidenceIds":["e14"]},{"text":"Each step is worked out in its own paragraph: step 1 in § 2, step 2 in § 3, step 3 in § 4 and step 4 in § 5.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Outside protection zone type III, rubric 53 exception d does not classify a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up. Such a dewatering is not an activity of subrubric 53.2, so art. 5.53.6.1.3 does not apply to it. These flow limits are not counted per extraction: the flows of all groundwater extractions that belong to one environmental-technical unit are added together. Several dewaterings in one unit that each stay below a limit but together exceed it are therefore not exempt.","evidenceIds":["e7","e8","e1","e14"]},{"text":"This is no exemption from the order of steps itself: art. 6.9.1.4, § 3 (version from 8 April 2025) imposes the same four steps in the same order on dewatering that is not classified.","evidenceIds":["e15","e16","e17"]}],"limitations":["Atomic statement of the order of the cascade only. The steps are stated in their own records: § 2 (limiting the extracted volume and returning water to the ground) in lk-f8974110-ec62-46e8-80b9-dbe599716ce6 and lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434, § 3 (useful use) in lk-98170aa2-3ec1-4caa-988e-5c9479d78173, and §§ 4 and 5 (discharge into surface water or a rainwater drain, and the conditions for the public sewer: last resort, the 200 m pipe rule unless the permit says otherwise, the plant operator's express consent above 10 m³ an hour, no flooding for third parties) in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd. Art. 6.2.2.1.2 § 5 makes the discharge of dewatering water depend on this cascade (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac). The sanitation contract of art. 2.6.2.1 of the integral water policy decree for discharges onto a public sewage treatment plant is stated in lk-84133a1c-d40c-4a0c-886d-54385754537d.","Force: the later archived Codex consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.53.6.1.1 and art. 5.53.6.1.3 as (08/04/2025 - ...) in its table of contents, with no later or future version, and contains the quoted text unchanged. The version from 8 April 2025 comes from art. 24 of the Flemish decree of 21 June 2024 (flemish-vlarem-ii-water-amendment-decree-2024-06-21). None of three later amending decrees in the archive (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends these articles. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Rubric 53 exception d is quoted from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); the quoted wording occurs unchanged in the following version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, passage p-2401220003f4a1da2fe91e35). Whether a site lies in protection zone type III was not consulted; Flie must not infer it.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade; it is not claimed here. The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 differs from this cascade and is repealed (see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","For Flie: a site with dewatering could carry company-entered data on the cascade step used; Flie must not decide that a step of the cascade was impossible or that the cascade was followed.","Split from lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d; this record states only the order of the cascade (§ 1), with its scope. Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here; the definition in art. 1.1.2 is not quoted. The other rules of art. 6.9.1.4 on non-classified dewatering, such as the maximum of fourteen days in § 4, are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e2"],"note":"Atomic successor: the order of the dewatering cascade (art. 5.53.6.1.3, § 1)."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification and exception d are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e7","e8","e14","e16","e9","e10","e11","e12","e13"],"note":"Latest start among the parts the record states: the introduction to rubric 53 on the total capacity of all extractions is only proven in the archive in the version from 3 November 2026. Later than strictly necessary: art. 5.53.6.1.3, § 1 VLAREM II applies from 8 April 2025 (art. 24 of the Flemish decree of 21 June 2024, with the start set by the ministerial decree of 30 September 2024), and so do exception d of rubric 53 (art. 55, 6° of the same decree) and art. 6.9.1.4. Permit applications and notifications filed before 8 April 2025 are decided under the old classification list (art. 68)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5

- inputSha256: `cad3d0b48ce68e5bb09e85def3bf92f9fb312f785ab028b1cdd42fc8e8da3dba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (cited), flemish-vlarem-ii-1995/p-b9f61c82ddf76f187b9da439 (cited), flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (cited), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.7 (storage of flammable liquids, rubric 6.4): the operator of a class 1 installation keeps a register or alternative information carrier with at least the nature and quantities of the stored flammable liquids, kept so that the quantities present can be determined at any moment, and holds it on site for the supervisor for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2299fb3f49a03d011abafa7","versionStart":"2015-06-01","quote":"§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-572f98e7f93f53e03073c68a","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.7. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a class 1 installation storing flammable liquids.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps a register or alternative information carrier of the nature and quantities of stored flammable liquids and keeps it on site available to the supervisor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only for an installation classified in class 1.","evidenceIds":["e1"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The data must allow the quantities present to be determined at any moment; the register is held on site for at least one month.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Retention on site: at least 1 month.","evidenceIds":["e3"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-572f98e7f93f53e03073c68a, p-c2299fb3f49a03d011abafa7; context passage p-b9f61c82ddf76f187b9da439.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Whether the one-month period means the register covers at least the last month or must be kept for one month after each entry is not stated; the reading was not checked against guidance.","The text says 'een inrichting, die ingedeeld is in klasse 1' and does not say whether that is the class of the rubric 6.4 store alone (more than 5,000,000 l, which is unusual for a small construction company) or the class of the classified installation as a whole, which can be class 1 because of another rubric; this was not settled. For Flie: if a company keeps a fuel stock list in Flie it remains the company's own record; Flie must not claim it satisfies this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-a540a991-9766-44b2-b878-8815f76c6342

- inputSha256: `d23d0d6c1381cbc5c35f6d61a5fe2a0ca9b41fa66f66b9e9fadd5456a3c865ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7381abcb682cd388c348ec47 (context), flemish-vlarem-ii-1995/p-7d06dd26fbb65b7964bf56f8 (cited), flemish-vlarem-ii-1995/p-292b8c8bc6effe3f6e6bd3ef (cited), flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a540a991-9766-44b2-b878-8815f76c6342","kind":"obligation","title":"Boreholes taken out of service (VLAREM II art. 5.55.1.3 §§ 1-2, wording from 26 November 2022): when the operator takes a borehole or its installation out of service, the exposed aquifer is sealed with impermeable material (swelling clay, cement); a borehole taken out of service that is a potential danger to groundwater quality must be filled in accordance with the code of good practice in annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d06dd26fbb65b7964bf56f8","versionStart":"2022-11-26","quote":"Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-292b8c8bc6effe3f6e6bd3ef","versionStart":"2022-11-26","quote":"De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."}],"actor":{"text":"The operator of a borehole within chapter 5.55 (rubric 55, drilling).","evidenceIds":["e1","e2"]},"action":{"text":"Seal the exposure of the aquifer with an impermeable material such as swelling clay or cement when taking the borehole, its installation or a part out of service; fill the borehole or part of it according to the code of good practice for drilling, exploiting and closing groundwater wells (annex 5.53.1) when it is a potential danger to groundwater quality.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The filling duty of § 2 applies where the borehole or part of it is a potential danger to groundwater quality.","evidenceIds":["e2"]}],"limitations":["Paragraph 1 is a context passage outside the assigned batch (p-7d06dd26fbb65b7964bf56f8); § 3 (two days' advance notice of constructing or filling a boring subject to permit or notification) is noted in the proposition on art. 5.53.5.2.","Annex 5.53.1 (code of good practice) was not read; who decides whether a borehole is a 'potential danger' is not stated.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-a8c8df04-c544-4536-b622-fb73530bb751

- inputSha256: `4f89f582e3f9e551fb398790e1a24eb0ffdf2820894f271860f090756638da1d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3de926d61478449a41b51358 (context), flemish-vlarem-ii-1995/p-86f05fd85bb4b4746c75ab22 (cited), flemish-vlarem-ii-1995/p-fb8d26f088b3266f9cf00d1b (cited), flemish-vlarem-ii-1995/p-9754b1bf44fd01587c929551 (cited), flemish-vlarem-ii-1995/p-2acf5a1fd124bf2b1d43b329 (cited), flemish-vlarem-ii-1995/p-27d9c78135abda8c71f50e86 (cited), flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8c8df04-c544-4536-b622-fb73530bb751","kind":"threshold","title":"Required bund capacity for stores of dangerous liquids (VLAREM II art. 5.17.4.3.7): inside a water catchment area or protection zone, the bund holds the total capacity of all tanks or containers in it; outside, for fixed tanks, the largest of the largest tank plus 25% of the others or half the total for group 1, GHS01 or acutely toxic category 1-2 liquids, the total for group 1 liquids in above-ground rooms and cellars, and the largest tank for other dangerous liquids (double-walled tanks with permanent leak detection not counted); outside protected zones, for portable containers, at least 10% of the total for group 2 and 3 liquids and 25% for group 1 liquids (10% with a fire-extinguishing installation agreed with the fire service), and in every case at least the largest container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86f05fd85bb4b4746c75ab22","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb8d26f088b3266f9cf00d1b","versionStart":"2015-06-01","quote":"§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"(dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"a) het waterinhoudsvermogen van de grootste houder, vermeerderd met 25 % van het totale waterinhoudsvermogen van de andere in de inkuiping geplaatste houders;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"b) de helft van het totale waterinhoudsvermogen van de erin geplaatste houders;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"2° voor de opslag van gevaarlijke vloeistoffen van groep 1 in bovengrondse lokalen en kelders: het totale waterinhoudsvermogen van alle erin geplaatste houders;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"3° voor de opslag van de overige gevaarlijke vloeistoffen: het waterinhoudsvermogen van de grootste houder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"Bij opslag binnen één inkuiping van diverse producten, die worden gekenmerkt door verschillende gevarenpictogrammen, worden de strengste voorschriften nageleefd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 2 en groep 3, in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"§4. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten moet de capaciteit van de inkuiping 25 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten bedragen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"De capaciteit mag tot 10% worden teruggebracht indien, in overleg met de bevoegde brandweer, een aangepaste brandblusinstallatie is aangebracht."},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"1° voor de opslag van gevaarlijke vloeistoffen van groep 1,ontploffingsgevaarlijke vloeistoffen gekenmerkt door gevarenpictogram GHS01 of acuut toxische vloeistoffen van gevarencategorie 1 en 2, de grootste van de volgende waarden:"}],"actor":{"text":"The operator of a store of dangerous liquids in fixed tanks or portable containers with a bund (subsection 5.17.4.3).","evidenceIds":["e1","e2"]},"action":{"text":"Provides a bund with at least the minimum capacity for the location, the liquid group and the type of container.","evidenceIds":["e2","e4","e9","e11"]},"conditions":[{"text":"Inside a water catchment area or protection zone: total capacity of all tanks or containers in the bund.","evidenceIds":["e2"]},{"text":"Outside, fixed tanks, group 1, GHS01 or acutely toxic (category 1-2) liquids: the larger of the largest tank plus 25% of the others, or half the total; group 1 liquids in above-ground rooms and cellars: the total; other dangerous liquids: the largest tank.","evidenceIds":["e14","e4","e5","e6","e7","e13"]},{"text":"With different hazard pictograms in one bund, the strictest rule applies.","evidenceIds":["e8"]},{"text":"Outside protected zones, portable containers: group 2 and 3 liquids at least 10% of the total; group 1 liquids 25%; always at least the largest container.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Double-walled tanks with a permanent leak-detection system are not counted for fixed-tank bunds outside protected zones.","evidenceIds":["e3"]},{"text":"For group 1 liquids in portable containers the 25% may be reduced to 10% with a suitable fire-extinguishing installation agreed with the competent fire service.","evidenceIds":["e12"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"100% in protected zones; 25%/50%/100%/largest tank for fixed tanks by group; 10% (group 2-3) or 25% (group 1, reducible to 10%) for portable containers, never below the largest container.","evidenceIds":["e2","e4","e5","e6","e7","e9","e11","e12"]}],"limitations":["Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995). Assigned passages p-27d9c78135abda8c71f50e86, p-2acf5a1fd124bf2b1d43b329, p-86f05fd85bb4b4746c75ab22; context passages p-9754b1bf44fd01587c929551, p-e8ce2e1eb0d0e72cd9d78dae, p-fb8d26f088b3266f9cf00d1b.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.3.7 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read. Art. 1.1.2 is the one cited article with later versions: see the limitation on the liquid groups.","Parallel rule for rubric 6.4 liquid fuels: lk-318f3654-b53f-4e72-a4b7-08db1be633d3 (P1-077, art. 5.6.1.3.7), which differs (largest tank for fixed tanks; 10% for mobile containers; a raised edge for viscous products); not a duplicate.","Art. 5.17.4.3.7 §§ 1-2 are context passages (p-fb8d26f088b3266f9cf00d1b, p-9754b1bf44fd01587c929551). Whether this article (in subsection 5.17.4.3, above-ground tanks) also governs drums and IBCs on a construction site depends on the classification of the store and was not determined.","The liquid groups come from the definitions of art. 1.1.2 (passage p-7fe55cd0474f3b2d6fe48c65 of the version from 12 December 2026, flemish-vlarem-ii-art-1-1-2-2026-12-12): group 1 is flammable liquids of CLP hazard categories 1-3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02 and liquid fuels and petroleum products marked with GHS02, in both cases with a flash point of 55 °C or more (diesel and heating oil normally, but the classification follows the product's label and safety data sheet); group 3 is other liquids with at least one hazard pictogram. The follow-up of 10 December 2026 compared the saved versions of art. 1.1.2 for 11 December 2026 only and from 12 December 2026 word for word with the version from 3 November 2026: they change only the air-quality definitions (chapter 2.5), the fugitive VOC definitions (section 4.4.6) and a typo, and leave the liquid-group and gas definitions unchanged.","Example, to be verified before use: four 200 l drums of a group 2 or 3 liquid outside a protection zone need a bund of at least 200 l (10% of 800 l is less than the largest drum).","For Flie: a depot or site fuel store could show the computed minimum bund capacity as advice from the volumes the office enters; Flie must not state that a bund complies and must show 'unknown' where the zone or group is not entered.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-a9f72c59-4474-41b8-b682-dc5b8f922080

- inputSha256: `52fab43ccd091f6acfb8d6a567f04a228db7351824bcd2c85334e303d1a7b625`
- dependencyDigests: `{"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56": "ee5cd23164e7b5bda0ed4329b3219109e457d777d72ebe7531f1a4c27d799fe5"}`
- passages: flemish-vlarem-ii-1995/p-406a8c8321bf296eb0375225 (context), flemish-vlarem-ii-1995/p-7092161ec63f90199ddea7d5 (cited), flemish-vlarem-ii-1995/p-e883cf182650ba895a87cf23 (context), flemish-vlarem-ii-1995/p-33ad535767c2693419686cef (context), flemish-vlarem-ii-1995/p-b4b858bd3d792b75befebdbd (cited), flemish-vlarem-ii-1995/p-9e61a5bce0b1ccc30e76113a (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (cited), flemish-vlarem-ii-1995/p-0751baa7d49015bbe83d08cf (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9f72c59-4474-41b8-b682-dc5b8f922080","kind":"obligation","title":"VLAREM II art. 5.6.1.3.6 § 6 (version from 1 June 2015; section 5.6.1, above-ground storage of flammable liquids, rubric 6.4): where the bund is wider than 30 m, the escape ladders or stairs are placed so that a person fleeing need not cover more than half the width of the bund plus 15 m to reach one","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7092161ec63f90199ddea7d5","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4b858bd3d792b75befebdbd","versionStart":"2015-06-01","quote":"§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030301d4f9e9ab5b88e93c49","versionStart":"2019-10-01","quote":"§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 (the paragraph is worded in the passive and names no builder).","evidenceIds":["e2"]},"action":{"text":"Places the escape ladders or stairs of a bund wider than 30 m within the stated escape distance.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e3"]},{"text":"Applies where the bund is wider than 30 m.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.3.17 § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending; tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection; tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules and the provisions of the section on the construction and installation of the tanks, the associated pipes and the filling point do not apply to them (§ 2); the text there does not name the bund or the foundation. By way of derogation from § 4, existing tanks that are not part of a tank park had to comply with art. 5.6.1.3.6 by 1 January 2003 (§ 6). A replacement tank meets all rules of the chapter except the separation distances (§ 5).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Above-ground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date: the distance and prohibition rules, the separation distances and the section's provisions on the construction and installation of the tanks, the associated pipes, the bund, the filling place and the filling point do not apply (art. 5.6.1.3.18 § 1); those that are not part of a tank park comply with art. 5.6.1.3.6 by 1 June 2020 at the latest, unless the permit says otherwise (§ 4); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Art. 3.2.3.3: unless the provisions concerned derogate, where running conditions are less strict than the provisions adapting VLAREM II to the CLP Regulation, existing storage of dangerous products and flammable liquids meets those stricter provisions from 1 June 2016, except the listed provisions, among them art. 5.6.1.3.6 §§ 3, 4, 5 and 6, which apply from 1 June 2018 (stated in lk-529e9ceb-240d-444e-a6df-5309e187cd00).","evidenceIds":["e13"]}],"quantities":[{"text":"Bund width above 30 m; escape distance at most half the bund width plus 15 m.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.6 and 5.6.1.3.2 as '01/06/2015 - ...', art. 5.6.1.1.1 as '01/06/2015 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42): this record states art. 5.6.1.3.6 § 6 only; the other rules of arts. 5.6.1.3.2 and 5.6.1.3.6 are stated in lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f, lk-fad4db37-a539-403d-b13a-65f742923bd3, lk-2a894660-847c-4cfe-8a49-cebc8a0efa99, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988, lk-b2ee843e-4329-4339-8ce2-262e465bca76. The classification rows of rubrics 6.4 and 17.3.2.1.1, the art. 1.1.2 definition and the content of annex 5.17.2 are no longer restated; the transitional rules of arts. 5.6.1.3.17 and 5.6.1.3.18 were added after two Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b).","Whether a store is classified under rubric 6.4, and in which class, follows the rubric 6.4 record (lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56); liquid fuels labelled GHS02 are classified under rubric 17.3 instead (lk-220d70e6-d147-496a-839b-95f0be4b5c32) and fall under chapter 5.17. Whether a particular depot, yard or site tank is classified is not concluded here.","Art. 5.6.1.3.17 § 4 (compliance of existing tanks by 1 August 1999 or 2001, except the construction and placement of tanks and pipes and the construction and tightness of the bund of tank parks) and art. 5.6.1.3.18 § 7 (tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3) were read and are not claimed; art. 5.6.1.3.18 §§ 1, 4 and 7 are also stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc. Read together, §§ 2 and 6 of art. 5.6.1.3.17 suggest that existing tanks in a tank park are not bound by art. 5.6.1.3.6; the text does not say so expressly.","For Flie: a construction company may be the contractor that builds a bund or tank foundation; Flie may hold the related documents as the company's own records but must not decide that a threshold is met or that the work complies.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.6 § 6 (escape ladders or stairs)."},{"type":"DEPENDS_ON","target":"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56","evidenceIds":["e3"],"note":"Scope is rubric 6.4 (art. 5.6.1.1.1 § 1); whether and in which class a store is classified is stated in the rubric 6.4 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4","e1"],"note":"Latest start among the quoted parts: art. 5.6.1.3.17 on existing tanks is archived in the version from 1 October 2019. VLAREM II art. 5.6.1.3.6 § 6, on escape ladders in bunds wider than 30 m, itself dates from 1 June 2015, art. 5.6.1.3.18 from 23 February 2017 and art. 3.2.3.3 from 5 September 2016. The escape rule therefore applied earlier; for storage that existed on 1 June 2015 with less strict conditions, § 6 applied from 1 June 2018 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec

- inputSha256: `762bb810bd4ac95363417c24522f43535ab305dfb2d7e983f3de1798b27596c8`
- dependencyDigests: `{"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2.3 and 3.4 (separator logbook and documents, version from 1 January 2025), binding through art. 4.2.3bis.5 on every hydrocarbon separator imposed in the environmental permit and through the tank articles that refer to the annex: the operator records all maintenance and interim checks of the proper working of the separator's components (coalescence filter, valve and the like); a logbook holds the separator's cleaning dates and the results of the effluent measurements at the sampling point; the results of those checks go into the periodic-inspection reports; the operator keeps the nominal-size calculation and the CE declaration of performance available to the expert who carries out the commissioning inspection; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."}],"actor":{"text":"The operator (exploitant) of a classified installation or activity with a hydrocarbon separator imposed as a condition in its environmental permit (art. 4.2.3bis.1 with art. 4.2.3bis.5), including a tank installation whose liquid-tight areas drain through a hydrocarbon separator.","evidenceIds":["e13","e14","e9","e10"]},"action":{"text":"Records maintenance and interim checks, keeps a logbook of cleaning dates and effluent measurements, and keeps the sizing calculation and CE declaration of performance available for the commissioning expert.","evidenceIds":["e9","e10"]},"conditions":[{"text":"Scope: section 4.2.3bis applies to hydrocarbon separators imposed as a condition in the environmental permit for the classified installation or activity, and art. 4.2.3bis.5 requires such a separator to comply with annex 5.17.7.","evidenceIds":["e13","e14"]},{"text":"The operator records all maintenance and interim checks of the proper working of the components (coalescence filter, valve and the like); a logbook holds the cleaning dates of the separator and the results of the effluent measurements at the sampling point.","evidenceIds":["e9"]},{"text":"The results of those checks are included in the periodic-inspection reports; the text does not say more precisely which checks are meant.","evidenceIds":["e12"]},{"text":"The operator keeps the calculation of the nominal size and the CE declaration of performance available to the expert who carries out the commissioning inspection of the installation.","evidenceIds":["e10"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","Two routes of application: (1) art. 4.2.3bis.5 (version from 1 January 2025, inserted by art. 2 of the decree of 6 September 2024, archived as flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06) requires the hydrocarbon separator to comply with annex 5.17.7, and art. 4.2.3bis.1 makes section 4.2.3bis apply to every hydrocarbon separator imposed as a condition in the environmental permit of a classified installation or activity, whether or not it serves a tank installation; (2) the articles of chapter 5.6, section 5.17.4 and chapter 6.5 that refer to the annex for tank installations. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-4f4973c4c515cbeca71bb1be) lists art. 4.2.3bis.5 as '4.2.3bis.5. (01/01/2025 - ...)'. For the tank route, much of the annex text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Arts. 4.2.3bis.1-4.2.3bis.4 (scope, sizing, cleaning and the three-monthly operator inspection) are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2. Separately from this record's logbook, art. 4.2.3bis.4 requires the operator to inspect the separator at least every three months and keep a logbook of those inspections, unless the separator has an alarm system (passage p-d1a60f2fc07852e24641927f); that inspection rule is stated in lk-6dae2550 and lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110. Annex 5.3.2 points 52-53 were not re-read.","Practical for construction depots with refuelling or wash areas: a recurring maintenance and logbook task Flie could hold as the company's own record; it must not certify the separator.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the operator's records, logbook and documents (point 3.2.3) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) found the actor limited to tank installations, the record now cites art. 4.2.3bis.1 and art. 4.2.3bis.5 as the scope basis (every separator imposed in the environmental permit), names the separate art. 4.2.3bis.4 inspection logbook and links lk-6dae2550 instead of saying art. 4.2.3bis was not re-read. Quotations checked against the archived Codex text (lines 30240, 30249, 41315).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e9","e10"],"note":"Atomic successor: operator's logbook and documents (point 3.2.3)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e2","e13"],"note":"Applies without prejudice to section 4.2.3bis, whose scope and operation rules lk-6dae2550 states."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-2147d7cf2eaaf65aa637389c (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART 4.2.3bis.3. (vanaf 2019-10-01)
De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA).
```

### flemish-vlarem-ii-1995 p-d1a60f2fc07852e24641927f (cited by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART 4.2.3bis.4. (vanaf 2019-10-01)
Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem.
```

### flemish-vlarem-ii-1995 p-7101ff7e8ad4340e1dcf302c (context by lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110)

```text
ART. 4.2.5.2.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-494c4c0c513b9ebdd58bcef6 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011)

```text
§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van brandbare vloeistoffen die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen. Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders.
```

### flemish-vlarem-ii-1995 p-406a8c8321bf296eb0375225 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.3.2. (vanaf 2015-06-01)
De vaste houders worden gebouwd volgens bijlage 5.17.2.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-7092161ec63f90199ddea7d5 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-ada0f334b0bfda3e43f2c72b (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 8. Geen enkele bedrijfsbewerking mag worden uitgevoerd zo de installatie niet in volmaakte staat van werking is.
```

### flemish-vlarem-ii-1995 p-1d79e3cfab5097dc64ab6660 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-39d07117689ee416171611be (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-94e8e348bad6d85577a83d8b (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 23. (vanaf 2024-10-06)
In artikel 5.53.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.”;
2° paragraaf 2 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-10361296d71c4248d336d390 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 24. (vanaf 2025-04-08)
In afdeling 5.53.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:
“Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-cbf02fd1940ababf20d76b1f (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Art. 5.53.6.1.1. De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c00852eac63ef2dc62405329 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-74b99b8f8db05b4d46d67a22 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Art. 5.53.6.1.3. §1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-3e857962f3142980f4ed4818 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-cf1c83f46003809e659f3c55 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§ 5. De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van thermische energieopslag in boorgaten worden uitgevoerd of dat een of meer leidingen of putten bij die systemen worden gewijzigd of buiten dienst worden gesteld.
```

### flemish-vlarem-ii-1995 p-f401d51052aba3bdf5c5faac (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 6.9.1.4. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-97b518794857b1f03b30c4d3 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-17a64a5ff032853ff8f46f04 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is conform het VLAREL van 19 november 2010, voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en terug in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en het serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Elke debietmeter die om welke reden ook weggenomen wordt, wordt zo spoedig mogelijk vervangen. Elke verwijdering en terugplaatsing van een debietmeter wordt onmiddellijk meegedeeld aan de toezichthouders. Dat kan via een webapplicatie van de Databank Ondergrond Vlaanderen. De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register.
```

### flemish-vlarem-ii-1995 p-10a22a0672646e788f6c412d (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§3. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, worden, in volgorde van prioritering, de volgende stappen toegepast:
1° het beperken van het onttrokken volume bemalingswater;
2° het nuttige gebruik van bemalingswater;
3° het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater;
4° het lozen van bemalingswater in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-92258e43f5ff47c7fb951c34 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§4. De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
De bemaling mag nooit langer dan veertien dagen actief zijn. De exploitant neemt de vereiste maatregelen naar stabiliteit van de uitgraving en aanwezige constructies om de bemaling altijd te kunnen stopzetten na veertien dagen.
```

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b9f61c82ddf76f187b9da439 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5, lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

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

### flemish-vlarem-ii-1995 p-7381abcb682cd388c348ec47 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
ART. 5.55.1.3. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-7d06dd26fbb65b7964bf56f8 (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 1. Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen.
```

### flemish-vlarem-ii-1995 p-292b8c8bc6effe3f6e6bd3ef (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 2. De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-3de926d61478449a41b51358 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§6. Als de inkuiping breder is dan 30 m worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 m om een reddingsladder of -trap te bereiken.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-86f05fd85bb4b4746c75ab22 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-fb8d26f088b3266f9cf00d1b (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten.
```

### flemish-vlarem-ii-1995 p-9754b1bf44fd01587c929551 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone wordt de minimale capaciteit van de inkuiping als volgt bepaald (dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht):<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° voor de opslag van gevaarlijke vloeistoffen van groep 1,ontploffingsgevaarlijke vloeistoffen gekenmerkt door gevarenpictogram GHS01 of acuut toxische vloeistoffen van gevarencategorie 1 en 2, de grootste van de volgende waarden:
a) het waterinhoudsvermogen van de grootste houder, vermeerderd met 25 % van het totale waterinhoudsvermogen van de andere in de inkuiping geplaatste houders;
b) de helft van het totale waterinhoudsvermogen van de erin geplaatste houders;
2° voor de opslag van gevaarlijke vloeistoffen van groep 1 in bovengrondse lokalen en kelders: het totale waterinhoudsvermogen van alle erin geplaatste houders;
3° voor de opslag van de overige gevaarlijke vloeistoffen: het waterinhoudsvermogen van de grootste houder.
Bij opslag binnen één inkuiping van diverse producten, die worden gekenmerkt door verschillende gevarenpictogrammen, worden de strengste voorschriften nageleefd.
```

### flemish-vlarem-ii-1995 p-2acf5a1fd124bf2b1d43b329 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 2 en groep 3, in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-27d9c78135abda8c71f50e86 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§4. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten moet de capaciteit van de inkuiping 25 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten bedragen. De capaciteit mag tot 10% worden teruggebracht indien, in overleg met de bevoegde brandweer, een aangepaste brandblusinstallatie is aangebracht. In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.3.9. (vanaf 2015-06-01)
Met behoud van de toepassing van andere bepalingen van dit besluit voldoen opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan de volgende voorwaarden:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de opslag wordt tegen de nadelige gevolgen van de inwerking van zonnestraling of de uitstraling van gelijk welke warmtebron beschermd;
2° opslag van gevaarlijke vloeistoffen van groep 1 samen met andere vloeistoffen is toegelaten mits deze laatste vloeistoffen het risico op of bij ongeval niet verhogen;
3° opslagplaatsen in een gebouw worden gebouwd zoals voorgeschreven in artikel 52 van het Algemeen Reglement voor de arbeidsbescherming;
4° opslagplaatsen buiten gebouwen die speciaal worden gebouwd voor de opslag van deze vloeistoffen en die niet beantwoorden aan artikel 52 van het Algemeen Reglement voor de arbeidsbescherming moeten zich op ten minste 10 m afstand bevinden van elk naburig gebouw;
5° de deuren van gesloten opslagplaatsen gaan open in de vluchtzin en zijn zelfsluitend; bij dubbele deuren blijft één deur continu vergrendeld; de andere deur moet zelfsluitend zijn; de deuren mogen tijdelijk geopend blijven als dit om bedrijfstechnische redenen vereist is. In geval van brand moeten ze evenwel automatisch sluiten. Het gebruik van schuifwanden is toegelaten op voorwaarde dat deze wanden, of het opslaglokaal, een of meer deuren tellen die aan bovenstaande voorschriften beantwoorden;
6° alle opslagplaatsen worden op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig geventileerd.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995 p-e883cf182650ba895a87cf23 (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-33ad535767c2693419686cef (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft.
```

### flemish-vlarem-ii-1995 p-b4b858bd3d792b75befebdbd (cited by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§6. Als de inkuiping breder is dan 30 meter worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 meter om een reddingsladder of -trap te bereiken.
```

### flemish-vlarem-ii-1995 p-9e61a5bce0b1ccc30e76113a (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 5.6.1.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-0751baa7d49015bbe83d08cf (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§7. In bestaande tankenparken voor de opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-a9f72c59-4474-41b8-b682-dc5b8f922080)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

