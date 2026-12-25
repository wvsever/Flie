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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 }
]
```

## lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d

- inputSha256: `9444e52b596f1adc280419aa735b5005b07982d9954a0f87ab56920031b2d2d5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (cited), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d","kind":"threshold","title":"VLAREM II annex 1, classification list, subrubric 3.2, 2° (version from 3 November 2026): discharging, without treatment in a wastewater treatment installation, domestic wastewater other than from dwellings with a flow above 600 m³ a year, at a discharge point in a municipality whose municipal zoning plan is definitively adopted, is class 3 where the point lies in a central area, a collectively optimised or individually to-be-optimised outlying area or outside the zoning plan, and class 2 where it lies in a collectively to-be-optimised outlying area","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 1° | […]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf77ef008f2f82df17f6226","versionStart":"2014-10-04","quote":"De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit."}],"actor":{"text":"Whoever discharges such domestic wastewater; the classification list names no addressee.","evidenceIds":["e1"]},"action":{"text":"The discharge is classified in class 3 or class 2 of subrubric 3.2 according to the area in which the discharge point lies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Domestic wastewater other than from dwellings, with a flow of more than 600 m³ a year, discharged without treatment in a wastewater treatment installation.","evidenceIds":["e1"]},{"text":"The discharge point lies in a municipality whose municipal zoning plan is definitively adopted (2°); subrubric 3.2, 1° is printed only as '[…]'.","evidenceIds":["e2","e5"]}],"quantities":[{"text":"Flow of more than 600 m³ a year (exclusive lower limit).","evidenceIds":["e1","e6"]},{"text":"Class 3: discharge point in a central area, a collectively optimised or individually to-be-optimised outlying area, or outside the zoning plan.","evidenceIds":["e3"]},{"text":"Class 2: discharge point in a collectively to-be-optimised outlying area.","evidenceIds":["e4"]}],"limitations":["Source: per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, 'Rubriek 2.3.4.2. tot 3.7', from 3 November 2026). Subrubric 3.2, 1° is printed as '[…]'. Later versions of the classification list and the authentic Official Gazette text were not read. The further columns of the row (such as the letter after class 2) are not interpreted here.","What a class means for the permit or notification duty is set outside this list and is not stated here. The conditions for these discharges are in part 4 (art. 6.2.2.1.1 § 3; chapter 4.2 applies to domestic wastewater of rubric 3.2 under art. 4.2.1.1); see lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29 and lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a for art. 4.2.8.2.1.","Which area a discharge point lies in follows from the zoning plan, which was not consulted; Flie must not infer it.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only the classes of subrubric 3.2, 2°.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: classes of subrubric 3.2, 2° of the classification list."}]}
```

## lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1

- inputSha256: `d7f7d181b1dedb314463a00afa7f7405f8fec7255d5157075fd066f4371d8aa8`
- dependencyDigests: `{"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200": "46ee7761659e29bc86f5bf894cf20a3542f40a01f167eb91500f604fcd7b7f6e"}`
- passages: flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (cited), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f571e90fb394a2356df34c23 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6ad620e55d7ca9b37cffb095 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ad4f376a7ea5bdb7973ea7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1","kind":"reference","title":"VLAREM II art. 6.2.2.1.1 § 2 (section 6.2.2, non-classified discharges, version from 4 October 2014): discharges of domestic wastewater not included in any treatment zone on the zoning plans follow the discharge conditions of section 6.2.2 for the individually to-be-optimised outlying area, unless connection to the central area or the collectively optimised outlying area is possible, in which case the conditions for those areas apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd925775a03119aa2c496c7f","versionStart":"2014-10-04","quote":"Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd925775a03119aa2c496c7f","versionStart":"2014-10-04","quote":"In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6ad620e55d7ca9b37cffb095","versionStart":"2014-10-04","quote":"ART. 6.2.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"Anyone discharging domestic wastewater within section 6.2.2 at a point not included in any of the treatment zones shown on the zoning plans. The paragraph names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Meets the discharge conditions that section 6.2.2 sets for discharges in the individually to-be-optimised outlying area; where connection to the central area or the collectively optimised outlying area is possible, meets the conditions that the section sets for discharges in those areas instead.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The discharge is one of domestic wastewater not included in one of the treatment zones shown on the zoning plans.","evidenceIds":["e1"]},{"text":"Section 6.2.2 applies only to discharges in municipalities whose municipal zoning plan has been definitively adopted (art. 6.2.2.1.1 § 1; scope stated in lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where connection to the central area or the collectively optimised outlying area is possible, the conditions of section 6.2.2 for discharges in the central area or the collectively optimised outlying area apply instead.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 6.2.2.1.1 stands in its version from 4 October 2014, which the Codex copy of the versions in force on 13 December 2026 still prints; no later version was found in the archive.","evidenceIds":["e1","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), art. 6.2.2.1.1 § 2 in its version from 4 October 2014; the Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) prints the article in that version with the same wording. The authentic Official Gazette text was not read.","The discharge conditions for each kind of area are in the later subsections of section 6.2.2 and are not stated here. The article does not say who establishes whether connection is 'possible' or by what test; that stays UNKNOWN. The zoning plans themselves were not consulted; Flie must not infer which zone a discharge point lies in.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only § 2 of art. 6.2.2.1.1.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: art. 6.2.2.1.1 § 2 (domestic wastewater outside the treatment zones)."},{"type":"DEPENDS_ON","target":"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200","evidenceIds":["e3","e4"],"note":"The rule applies within the scope of section 6.2.2 stated in the target."}]}
```

## lk-713c7116-fd45-48bb-9d26-45caa4531473

- inputSha256: `8b4192dda4af1dfbeb2a3b72982fce46db96cfde78a00ce5808eab7489df9868`
- dependencyDigests: `{"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779": "9b56bd8f587795e153b9c86073b6ca25457b2d30d2fb0c71010ca66712444f15"}`
- passages: flemish-vlarem-ii-1995/p-ca218ef03b41c02d4bdccda2 (context), flemish-vlarem-ii-1995/p-f3c31035d6bd16f1f0309ea1 (cited), flemish-vlarem-ii-1995/p-babac1b7475ab9c097dcd10e (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-713c7116-fd45-48bb-9d26-45caa4531473","kind":"threshold","title":"VLAREM II art. 4.2.2.3.1 (Part 4, subsection 4.2.2.3, discharge of industrial wastewater without dangerous substances into the public sewer, version from 19 April 2014): in a municipality whose zoning plan is finally adopted, a discharge in the central area, the collectively optimised or the collectively to-be-optimised outlying area meets the general conditions: pH between 6 and 9.5, at most 45 °C, suspended matter at most 1 cm and not hampering pumping and treatment stations by its structure, no dissolved flammable or explosive gases nor products that can release them, no spreading of fumes that spoil the environment, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances, and without express permit no substances that endanger sewer and treatment staff, damage or block pipes, hamper pumping and treatment installations or can heavily pollute the receiving surface water; a discharge onto a public sewage treatment plant is judged by the criteria of arts. 2 and 3 of the decree of 21 February 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"ART. 4.2.2.3.1. (vanaf 2014-04-19)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;\n2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;\n3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) 1 g/l zwevende stoffen;\nb) 0,5 g/l stoffen, extraheerbaar met petroleumether;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\nb) de leidingen kunnen beschadigen of verstoppen;\nc) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;\nd) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014"},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."}],"actor":{"text":"Operator of a classified installation or activity (Parts 3, 4 and 5 apply to classified installations or activities, art. 3.1.1, § 1) that discharges industrial wastewater ('bedrijfsafvalwater') without dangerous substances into the public sewer in the zones named. The article is worded passively and does not name the responsible person.","evidenceIds":["e2","e10","e13","e14"]},"action":{"text":"Keeps the discharged wastewater within the general conditions of points 1° to 6°: pH, temperature, size and structure of suspended matter, no dissolved flammable or explosive gases or gas-releasing products and no spreading of fumes that spoil the environment, the content limits, and no harmful substances without an express permit.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"The municipality's zoning plan is finally adopted and the discharge is in the central area or in the collectively optimised or collectively to-be-optimised outlying area.","evidenceIds":["e2"]},{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering'; Part 4 sets general environmental conditions for classified installations (art. 3.1.1, § 1).","evidenceIds":["e10","e13","e14"]},{"text":"Substances that endanger sewer and treatment staff, can damage or block pipes, hamper pumping and treatment installations or can heavily pollute the receiving surface water are allowed only with an express permit.","evidenceIds":["e6","e7"]},{"text":"To judge a discharge onto a public sewage treatment plant, the criteria of arts. 2 and 3 of the Flemish Government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant apply (point 7°, as replaced by art. 36 of that decree); the art. 2 criteria are stated in lk-dc50d988-4eeb-4ec5-a9bc-73165921a779.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"A discharge of such wastewater in the individually to-be-optimised outlying area must instead meet the conditions of art. 4.2.2.1.1 (art. 4.2.2.3.2).","evidenceIds":["e11"]}],"timing":[{"text":"Article version from 19 April 2014.","evidenceIds":["e1"]},{"text":"For existing permitted or notified discharges, conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption (art. 4.2.2.3.3, stated in lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12).","evidenceIds":["e12"]}],"quantities":[{"text":"pH 6-9.5; at most 45 °C; suspended matter at most 1 cm; at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-f3c31035d6bd16f1f0309ea1.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.2.2.3.1 (version from 19 April 2014) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read. The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.2.2.3.1 as (19/04/2014 - ...) with the same wording, and arts. 4.2.2.3.2 and 4.2.2.3.3 as open-ended versions from 1 August 2008.","Subsection 4.2.2.3 concerns industrial wastewater without dangerous substances discharged into the public sewer; art. 4.2.2.3.2 (context p-878ac20ba193d46bbf327089) sends discharges in the individually to-be-optimised outlying area to art. 4.2.2.1.1. Whether this general rule applies to a given discharge without an environmental permit, and how it relates to the dewatering rules (see lk-7016b71a-2f4a-42a2-af92-000000000036), was not examined. The criteria of art. 2 of the decree of 21 February 2014 to which point 7° refers are stated in lk-dc50d988-4eeb-4ec5-a9bc-73165921a779; art. 3 of that decree (emergency connections) is not claimed. The classification of the discharge under annex 1, rubric 3.4 is stated in lk-f80622b4-a288-4de8-9d82-02193918dd5d.","For Flie: wash water from cleaning tools, concrete trucks or a depot yard may be industrial wastewater. Flie cannot test water; the office may record the company's discharge permit and conditions as its own data.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the general conditions of art. 4.2.2.3.1, now including the second sentence of point 4° (no spreading of fumes that spoil the environment), the classified-installation scope of Part 4 (art. 3.1.1, § 1), the art. 4.2.2.3.2 exception and the art. 4.2.2.3.3 transition. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 4.2.2.3.1, points 1° to 7° (general discharge conditions)."},{"type":"DEPENDS_ON","target":"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779","evidenceIds":["e8","e9"],"note":"Point 7° makes the criteria of art. 2 of the decree of 21 February 2014, stated in the target, the rules for judging a discharge onto a public sewage treatment plant."}]}
```

## lk-a0aeede0-3e44-43cd-99b8-f90a41631124

- inputSha256: `f3bdc0da7bd24a6a98305779e6658ed4d57e16c662c988c18a6c7731bb23634d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (cited), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (cited), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","kind":"definition","title":"Scope of VLAREM II section 6.2.2 on non-classified discharges (art. 6.2.2.1.1): the section governs discharges of domestic wastewater from dwellings, other domestic wastewater up to 600 m³ a year, non-polluted rainwater and non-polluted dewatering water, and the operation and maintenance of individual pre-treatment installations, in municipalities whose municipal zoning plan is definitively adopted; domestic wastewater outside the treatment zones follows the rules for the individually optimised outlying area unless connection to the central or collectively optimised area is possible; other domestic wastewater above 600 m³ a year (rubric 3) falls under part 4","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"1° huishoudelijk afvalwater afkomstig van woongelegenheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"3° niet-verontreinigd hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd925775a03119aa2c496c7f","versionStart":"2014-10-04","quote":"Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf77ef008f2f82df17f6226","versionStart":"2014-10-04","quote":"De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2"}],"actor":{"text":"Anyone discharging the listed non-classified waters, and anyone operating or maintaining an individual pre-treatment installation.","evidenceIds":["e1","e6"]},"action":{"text":"Applies the discharge conditions of section 6.2.2 to these discharges.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The discharge takes place in a municipality whose municipal zoning plan has been definitively adopted.","evidenceIds":["e7"]},{"text":"Domestic wastewater not included in a treatment zone on the zoning plans follows the conditions for the individually optimised outlying area, unless connection to the central area or the collectively optimised outlying area is possible, in which case the conditions for those areas apply.","evidenceIds":["e8"]},{"text":"Consistent with this scope, rubric 3 of the classification list (note 2) lists as not classified the discharge of domestic wastewater from dwellings, of other domestic wastewater up to 600 m³ a year (each with any treatment installation belonging to it) and of dewatering water exempted under rubric 53.","evidenceIds":["e10","e11","e12"]}],"exceptions":[{"text":"Domestic wastewater other than from dwellings with a flow above 600 m³ a year (rubric 3 of the classification list) is governed by part 4 of the decree; in a municipality with a definitive zoning plan, discharging it without treatment is rubric 3.2, class 3, or class 2 where the discharge point lies in a collectively to-be-optimised outlying area.","evidenceIds":["e9","e13","e14","e15"]}],"quantities":[{"text":"600 m³ a year for domestic wastewater other than from dwellings.","evidenceIds":["e3","e9","e11","e13"]}],"limitations":["Research package rq-189f8f37f8a4cad78ae6858c370440e9 (flemish-vlarem-ii-1995). Assigned passages p-6faa975d393413120da213da, p-bd925775a03119aa2c496c7f, p-1bf77ef008f2f82df17f6226; p-b34b3832274f2c53aba4cbe1 is the article heading only. Phase 2 (9 December 2026) added rubric 3 of the classification list from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, 'Rubriek 2.3.4.2. tot 3.7', from 3 November 2026, current on 9 December 2026 with no later version; passages p-5a21df2a304171c44103cddb, p-feb5ff32856e85da5a15671c). Round 3 (10 December 2026): the rubric 3 version from 3 November 2026 follows the industrial emissions decree of 1 October 2026 (art. 41, from 3 November 2026), which in rubric 3 changes column 6 of 3.4, 3° and 3.5, 3° and replaces 3.6 (41° to 43°, passage p-3c778e731f9b934ca7954a82), besides renaming column 6 and repealing column 7 for the whole list (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007); it does not name note 2 a), b) or h) or rubric 3.2, which are quoted here.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 6.2.2.1.1 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","The substantive conditions for non-classified dewatering water are in art. 6.2.2.1.2 § 5 and are claimed in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac (phase 2); the dewatering cascade it refers to is claimed for subrubric 53.2 in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d.","Rubric 3 note 2 h) leaves unclassified the discharge of dewatering water 'exempted in rubric 53'; rubric 53 itself (exception d: dewatering for works under 1,000 m³ a day and 10,000 m³ a year, at most 4 m lowering, at most 14 days, outside protection zone type III) is now read from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (passage p-616080d736b9a0de54f47319, from 3 November 2026 to 25 September 2027) and is quoted in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac and lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d; the version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26) changes only subrubric 53.3 and leaves that exception unchanged. Whether the discharge of dewatering water from a dewatering classified under rubric 53.2 is a 'non-classified discharge' in the sense of this section is not stated and was not resolved.","The proposition lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) quotes an older hierarchy from art. 6.2.1.2 § 3 (reinfiltrate, else surface water or rainwater drain, sewer only if technically impossible). It is historical: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, arts. 6.2.1.1 to 6.2.1.4, from 31 March 2012 according to Codex, and that proposition is now marked as historical. The current cascade of art. 5.53.6.1.3 (version from 8 April 2025) adds limiting the pumped volume and useful use, allows the rainwater part of a separate sewer, tests sewer discharge against best available techniques and the 200 m rule, and requires the plant operator's consent above 10 m³ an hour.","In municipalities without a definitive zoning plan other rules apply that were not read in this batch.","For Flie: a site that uses dewatering can record whether the water is discharged and where, as company-entered data; Flie must not decide that water is 'non-polluted' or that the cascade was followed.","LR5 improvement 2026-12-25: split into lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200 (scope of section 6.2.2, art. 6.2.2.1.1 § 1, with the referral of § 3 and the boundary towards rubric 3.8 discharges under chapter 4.2), lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1 (§ 2, domestic wastewater outside the treatment zones) and lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d (classes of subrubric 3.2, 2° of the classification list): the article's §§ 1 and 2 and the classification list have separate triggers and versions. The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the scope of section 6.2.2 (art. 6.2.2.1.1 § 1 and the referral of § 3), the separate rule of § 2 on domestic wastewater outside the treatment zones and the classes of subrubric 3.2 of the classification list, each with its own trigger and version. Original meaning and history are kept.","successorIds":["lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200","lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1","lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d"]}}
```

## lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33

- inputSha256: `a8011755bd611da438b20ff6777d4819e26010bd39569ce43a7120a751867304`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "6b31df5c7215a108d1f81f903c8fb3b93adaaf7141a90a4eff82ddc7359c7a1d"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-cd775e2d40ac5f12f7873719 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-4f3807181f38505007c5be9e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d27c00e9d8f4e15d0b3214ea (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-83d9f37470dff643eebecfed (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-e92f30b30f50da32d0137861 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0366ee35219b9ec3681ac598 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7bade611da3bdb21f803c7c2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4f3bd8be8e856e26bcdb2913 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4f0c3610572f225759024bb0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-66d7113220267246a139a75c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33","kind":"threshold","title":"VLAREM II art. 4.4.1.2, c) (classified installations in air protection zones): solid fuel for heating buildings contains at most 1 % volatile sulphur by weight","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-13f7484cf3f6215e8987e104","versionId":"1533300","versionStart":"2026-12-12","quote":"18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d27c00e9d8f4e15d0b3214ea","quote":"Artikel 4.4.1.1 van hetzelfde besluit wordt opgeheven."},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-0366ee35219b9ec3681ac598","quote":"In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4f0c3610572f225759024bb0","versionStart":"2014-10-04","quote":"ART. 4.4.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Use only solid fuel with a volatile sulphur content of at most 1 % by weight for heating buildings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1","e5","e6"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]},{"text":"Section 4.4.1 (general provisions of chapter 4.4) has no scope article that narrows this rule: its first article, art. 4.4.1.1, was repealed by art. 78 of the Flemish government decree of 16 May 2014 ('hetzelfde besluit' being the decree of 1 June 1995, VLAREM II, named in art. 45 that opens the series of its amendments). The Codex lists a version of art. 4.4.1.1 from 4 October 2014 whose text is printed only as '...'.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Volatile sulphur content of solid fuel: at most 1 % of the weight (inclusive maximum).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5 and lk-15694e69-38aa-4299-8663-5f19ae70dda4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-25: the repeal of art. 4.4.1.1 by art. 78 of the decree of 16 May 2014 (flemish-environment-clp-technical-update-decree-2014-05-16) added, so the chapter 4.4 general provisions contain no scope article for this rule; the date of entry into force of art. 78 is not printed in the archived decree text. The start of application is now UNKNOWN instead of the version date of the art. 1.1.2 definitions.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, c) (volatile sulphur in solid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The Codex Vlaanderen prints Art. 4.4.1.2 as a single version without a start date ('(... - ...)'), so since when point c) has applied is not shown. The definitions of the two kinds of protection zone in Art. 1.1.2, to which the article refers, are quoted in their version from 12 December 2026; their earlier wording was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a494f399-63e0-4718-a997-d67ca7c49b1c

- inputSha256: `248c66a679eb6cd31863d453c572042e0bd430b1d6d61198274e0df98ba199d3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-126aea1bd03615119ea944ab (context), flemish-vlarem-ii-1995/p-a494f39963e0c7188997d67c (cited), flemish-vlarem-ii-1995/p-22658fa13535e8b810aba256 (cited), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (context), flemish-vlarem-ii-1995/p-b0b831da3c4246752330e22c (cited), flemish-vlarem-ii-1995/p-dc72be728b176b3805d2b9d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a494f399-63e0-4718-a997-d67ca7c49b1c","kind":"obligation","title":"VLAREM II art. 5.2.5.6.3 §§ 3 to 5 (monolandfills for dredging spoil from surface waters of the public hydrographic network, section 5.2.5, rubric 2.3.7, a), version from 1 March 2009): on completing the final finishing of the landfill, the operator submits an aftercare plan for approval, with at least a schedule for the controls and measurements required by the permit and a work plan for the aftercare activities; OVAM approves the groundwater controls and measurements and the supervising authority all other points","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"§ 3. Bij het beëindigen van de definitieve afwerking van de stortplaats legt de exploitant een nazorgplan ter goedkeuring voor. Het nazorgplan dient minstens de volgende punten te bevatten :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"1° een tijdschema voor het uitvoeren van de in de vergunning opgelegde controles en metingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a494f39963e0c7188997d67c","versionStart":"2009-03-01","quote":"2° een werkplan voor het uitvoeren van de nazorgactiviteiten vermeld in § 2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22658fa13535e8b810aba256","versionStart":"2009-03-01","quote":"§ 4. Het nazorgplan wordt goedgekeurd door de Openbare Vlaamse Afvalstoffenmaatschappij inzake de controle en de metingen van het grondwater en door de toezichthoudende overheid inzake alle andere punten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0b831da3c4246752330e22c","versionStart":"2009-03-01","quote":"§ 5. Het goedgekeurde nazorgplan maakt deel uit van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de stortplaats."}],"actor":{"text":"Operator of a monolandfill for dredging or clearance spoil (rubric 2.3.7, a) of the classification list; VLAREM II section 5.2.5, monolandfills for dredging spoil from surface waters of the public hydrographic network).","evidenceIds":["e1","e4","e5","e7"]},"action":{"text":"Submit an aftercare plan for approval that contains at least a schedule for carrying out the controls and measurements required by the permit and a work plan for carrying out the aftercare activities of § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The landfill is an installation of rubric 2.3.7, a) (monolandfills for dredging or clearance spoil, class 1), to which art. 5.2.5.1.1 applies the environmental conditions of section 5.2.5.","evidenceIds":["e4","e5","e7"]},{"text":"The plan is approved by OVAM (Openbare Vlaamse Afvalstoffenmaatschappij) as regards the control and measurement of groundwater and by the supervising authority as regards all other points (§ 4); the approved plan forms part of the supervising authority's official report establishing the final finishing of the landfill (§ 5).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Unless otherwise provided in the applicable regulations or in the environmental permit for the operation of the classified installation (art. 5.2.5.1.1, first paragraph).","evidenceIds":["e5"]},{"text":"The environmental permit may deviate from the environmental conditions of the section provided the provisions of Directive 1999/31/EC of 26 April 1999 on the landfill of waste are met (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e6"]}],"timing":[{"text":"On completion of the final finishing of the landfill ('bij het beëindigen van de definitieve afwerking').","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.2.5.6.3 in its version from 1 March 2009 and art. 5.2.5.1.1 in its version from 23 February 2017; rubric 2.3.7, a) from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026). The Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.5.6.3 as (01/03/2009 - ...) and art. 5.2.5.1.1 as (23/02/2017 - ...). The authentic Official Gazette texts were not read.","Art. 5.2.5.1.1 speaks of the conditions 'vastgesteld door deze subafdeling' in its first paragraph and 'door deze afdeling' in its second; the section heading and the article's placement are read here as applying section 5.2.5 to rubric 2.3.7, a), which the text does not spell out further.","Other landfills: for category 1, 2 and 3 landfills art. 5.2.4.5.4 § 3 (version from 20 September 2013) requires the aftercare plan before ('voor') the end of the final finishing; that rule is not stated here. Directive 1999/31/EC is not archived, so what a permit deviation must respect was not read. The aftercare activities of § 2 and the content of the permit controls are not stated here.","LR5 improvement 2026-12-25: scope limited to monolandfills for dredging spoil (section 5.2.5, rubric 2.3.7, a)), the exception and permit deviation of art. 5.2.5.1.1, the approving authorities of § 4 and the official report of § 5 added.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a6750baf-7438-4b82-93de-b90df731c9ab

- inputSha256: `691ae012060d7da357a2049473f9b3df888c0f3f63ee66c7e8f1f2ea681eac36`
- dependencyDigests: `{"lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc": "a7c30f866dbc8c5e102990f681e988540085f303b457b768ef2025ade4d5fa54", "lk-2541596a-90ac-40be-9dcc-7a7965d1447b": "882a427d23862c43e29f87d0e6b06059b5315d7d3f77caa764c6fe08e43f5219", "lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "3633196b173b79746d486042591695a46ba45b9c71a7565f9f26ebc70436cc1f"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd8809d6ece6341821f83a76 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-275e49bd8df7f0ca815c6177 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6750baf-7438-4b82-93de-b90df731c9ab","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 1° (class 1 installations for building materials and mineral products): no operation wholly or partly in a residential area, a water extraction area or protection zone I, II or III; not for existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:\n1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"waterwingebied\" en \"beschermingszone type I, II en III\": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5bc786d2a6a49d8e08f51174","versionStart":"2026-12-12","quote":"- \"gebied\" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"1) wonen;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e2"]},"action":{"text":"Do not operate the installation if it lies wholly or partly in a residential area (woongebied), a water extraction area (waterwingebied) or protection zone I, II or III.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e2"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"'Waterwingebied' and 'beschermingszone type I, II en III' are the areas and zones delimited under the groundwater decree of 24 January 1984 (art. 1.1.2).","evidenceIds":["e4"]},{"text":"Residential area ('woongebied'): art. 1.1.2 defines 'gebied', unless specified otherwise, as an area of the regional plans, of the general or special land-use plans, of a designation category such as 'wonen' in a spatial implementation plan, or of a valid subdivision permit. It equates the areas of those later plans and permits with the corresponding regional-plan areas.","evidenceIds":["e15","e16","e17","e18"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e5","e6"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e7"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e9","e10"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e11","e12","e13","e14"]},{"text":"The Flemish minister may allow an individual deviation from the environmental conditions of VLAREM II by a reasoned decision (art. 1.2.2.1 § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e19","e20"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from the spatial plans and subdivision permits that art. 1.1.2 ('gebied') refers to; these were not read. For a spatial implementation plan without a designation category, art. 1.1.2 looks at a comparable main use, but its equation clause does not name that case.","VLAREM II, as archived, does not define 'inplantingsregels'. That this prohibition is a siting rule is a reading of its content (it depends only on the location of the installation), not a statement of the text. The conditions for an individual deviation (arts. 1.2.2.1 to 1.2.2ter.3) are not worked out here.","The 100 m distance rule is the separate record lk-2459b341-61ec-4221-8c61-a9434a0eebd4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; locations named, § 2 exception, chapter exclusions and zone definition added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): exceptions for acquired rights to operate and changes (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2) and for individual deviations (art. 1.2.2.1), and the definition of areas (art. 1.1.2) added.","LR5 improvement 2026-12-25: the dependency on art. 3.1.1 § 5 now points to the two records that state its first and second paragraphs; the start of application is now UNKNOWN instead of the version date of the art. 1.1.2 definitions.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e1"],"note":"Atomic successor: art. 5.30.0.2 § 1, 1° (location)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e7"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."},{"type":"DEPENDS_ON","target":"lk-2541596a-90ac-40be-9dcc-7a7965d1447b","evidenceIds":["e9"],"note":"The siting exemption for a new installation with an acquired right to operate (art. 3.1.1 § 5, first paragraph) is stated in the target."},{"type":"DEPENDS_ON","target":"lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc","evidenceIds":["e10"],"note":"The siting exemption for changes of at most 100 % after a change of the classification list or of spatial plans (art. 3.1.1 § 5, second paragraph) is stated in the target."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The Codex Vlaanderen prints Art. 5.30.0.2 as a single version without a start date ('(... - ...)'), so since when it has applied is not shown. The definitions quoted from Art. 1.1.2 stand in their version from 12 December 2026 and the scope and exception articles in versions from 31 March 2012 and 23 February 2017; their earlier wording was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725

- inputSha256: `1e1cf9798df12212337deedabb921fb47831479dbb3e646f2bd3b1c7a2905b55`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca218ef03b41c02d4bdccda2 (context), flemish-vlarem-ii-1995/p-f3c31035d6bd16f1f0309ea1 (cited), flemish-vlarem-ii-1995/p-babac1b7475ab9c097dcd10e (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-3f7766a88ca0688e33c65514 (cited), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (cited), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (context), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (cited), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","kind":"threshold","title":"Flemish VLAREM II art. 4.2.2.3.1 (discharge into public sewers of industrial wastewater without dangerous substances, in a municipality with a final zoning plan, in the central area or collectively optimised or to-be-optimised outlying area): pH between 6 and 9.5, at most 45 °C, suspended matter at most 1 cm and not hampering pumps and treatment, no dissolved flammable or explosive gases or products releasing them, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances, and without express permit no substances endangering sewer staff, damaging or blocking pipes, hampering pumping and treatment plants or heavily polluting the receiving water","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;\n2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;\n3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) 1 g/l zwevende stoffen;\nb) 0,5 g/l stoffen, extraheerbaar met petroleumether;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\nb) de leidingen kunnen beschadigen of verstoppen;\nc) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;\nd) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"ART. 4.2.2.3.1. (vanaf 2014-04-19)"},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-30714ca56bbea108fc0ca32f","versionId":"1380029","versionStart":"2019-01-01","quote":"§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI."},{"id":"e11","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"Voor verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:\n1° Qverg > 200 m3/d;\n2° Qverg >2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d)."},{"id":"e12","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | 1° | tot en met 2 m3/h:\n3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3\n3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T\n3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T\n3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges"}],"actor":{"text":"Whoever discharges industrial wastewater without dangerous substances into the public sewer in the zones named.","evidenceIds":["e1","e8"]},"action":{"text":"Keeps the discharged wastewater within the general conditions on pH, temperature, particle size, gases and content limits.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The municipality's zoning plan is final and the discharge is in the central area or in the collectively optimised or to-be-optimised outlying area.","evidenceIds":["e1"]},{"text":"Substances harmful to sewer staff, pipes or treatment plants are allowed only with an express permit.","evidenceIds":["e5","e6"]},{"text":"To judge a discharge onto a public sewage treatment plant, the criteria of arts. 2 and 3 of the Flemish government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant apply.","evidenceIds":["e7"]},{"text":"Point 7° was given its current wording by art. 36 of the decree of 21 February 2014. Under art. 2 of that decree, a thorough evaluation of connecting the discharge to a public sewage treatment plant is needed above set criteria (for diluted wastewater, average BOD below 100 mg/l: permitted daily flow above 200 m³/d or above 2.5 % of the plant's biological line capacity, at least 20 m³/d; for other wastewater, load criteria as well); other industrial wastewater may in principle be discharged onto the plant if its operation and the transport to it are not disturbed.","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"pH 6-9.5; at most 45 °C; particles at most 1 cm; at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances.","evidenceIds":["e2","e4"]},{"text":"Classification of discharging industrial wastewater without treatment (rubric 3.4, annex 1 version from 3 November 2026): up to 2 m³/h class 3 if it holds no dangerous substances above the classification criteria, class 2 if it does; more than 2 up to 100 m³/h class 2; more than 100 m³/h class 1. Separating components by density (for example a hydrocarbon separator or grease trap, not a centrifuge) is not classified under rubric 3.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-f3c31035d6bd16f1f0309ea1.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.2.2.3.1 (version from 19 April 2014) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Subsection 4.2.2.3 concerns industrial wastewater without dangerous substances discharged into the public sewer; art. 4.2.2.3.2 (context p-878ac20ba193d46bbf327089) sends discharges in the individually to-be-optimised outlying area to art. 4.2.2.1.1. Whether this general rule applies to a given discharge without an environmental permit, and how it relates to the dewatering rules (see lk-7016b71a-2f4a-42a2-af92-000000000036), was not examined. Phase-2 follow-up: the decree of 21 February 2014 is now archived (flemish-sewage-plant-discharge-decree-2014; arts. 2 and 36 current in Codex, art. 2 in its version from 1 January 2019, art. 36 from 19 April 2014, no future version on 9 December 2026). The load criteria of art. 2 § 1 for undiluted wastewater were not claimed. The integral water policy decree it refers to is now archived (flemish-integral-water-policy-decree-2018-codified, the decree of 18 July 2003 as coordinated on 15 June 2018; round-3 follow-up of 10 December 2026): its art. 4.2.2.3.1 (version from 1 January 2024, a provision on the pollution levy) defines well-processable waste water (average COD/BOD at most 4, BOD/N at least 4, BOD/P at least 25 and BOD at least 100 mg/l) and complementary waste water (COD/BOD below 2, BOD/N above 8, BOD/P above 40 and BOD above 500 mg/l). These criteria were read and are not claimed here; whether they are the third and fourth subparagraphs the 2014 decree names was not counted. Rubric 3 is quoted in its version from 3 November 2026, produced by the industrial emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41): in the rows quoted it only replaced 'P' with 'M2' in column 6 of rubric 3.4, 3° (41°) and removed column 7 of the whole list (2°); the classes quoted and the rubric 3 exceptions are not changed by it. Its rules on dewatering discharges onto a treatment plant are proposed in lk-4d4b032b-5974-42d5-acf8-3308a46ce843.","For Flie: wash water from cleaning tools, concrete trucks or a depot yard may be industrial wastewater. Flie cannot test water; the office may record the company's discharge permit and conditions as its own data.","LR5 improvement 2026-12-25: split into lk-713c7116-fd45-48bb-9d26-45caa4531473 (general conditions of art. 4.2.2.3.1), lk-dc50d988-4eeb-4ec5-a9bc-73165921a779 (art. 2 of the decree of 21 February 2014) and lk-f80622b4-a288-4de8-9d82-02193918dd5d (annex 1, rubric 3.4). The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the general discharge conditions of VLAREM II art. 4.2.2.3.1 with two rules of other instruments and with other legal effects: the thorough-evaluation criteria of art. 2 of the decree of 21 February 2014 and the classification of discharges under annex 1, rubric 3.4. Split by rule; the original text and history are kept.","successorIds":["lk-713c7116-fd45-48bb-9d26-45caa4531473","lk-dc50d988-4eeb-4ec5-a9bc-73165921a779","lk-f80622b4-a288-4de8-9d82-02193918dd5d"]}}
```

## lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06

- inputSha256: `b09ff54ceeb01b1f0945565ea1e4433a4bbd616fde4d5eb8359b90ae246bba80`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-34606cdbb1116e1d5e493f07 (context), flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (cited), flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (context), flemish-vlarem-ii-1995/p-4ae0a4f8416ac803c57031a6 (context), flemish-vlarem-ii-1995/p-0b3c68a06d6e9aa2c15e8245 (cited), flemish-vlarem-ii-1995/p-d46b0b6145524409905c326a (cited), flemish-vlarem-ii-1995/p-4b8b63a1ba713ae89208397d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06","kind":"deadline","title":"VLAREM II art. 2.3.7.2.1 (section 2.3.7, assessment and management of bathing water quality, version from 15 May 2008): the Flemish ministers responsible for the environment and water policy and the Flemish minister responsible for health policy jointly designate all bathing waters no later than 31 March of each calendar year, and the designations set the start and duration of the bathing season","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc0c5469cbe9103666b05df8","versionStart":"2008-05-15","quote":"De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc0c5469cbe9103666b05df8","versionStart":"2008-05-15","quote":"ART. 2.3.7.2.1. (vanaf 2008-05-15)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b3c68a06d6e9aa2c15e8245","versionStart":"2019-01-01","quote":"§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"§ 3. Deze afdeling is niet van toepassing op :\n1° zwembaden en gezondheidsbaden;\n2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;\n3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren."}],"actor":{"text":"Flemish ministers responsible for the environment and water policy and the Flemish minister responsible for health policy, acting jointly.","evidenceIds":["e1"]},"action":{"text":"Jointly designate bathing waters and determine the start and duration of the bathing season.","evidenceIds":["e1"]},"conditions":[{"text":"Within section 2.3.7 of VLAREM II, which applies to all bathing waters designated under that section (art. 2.3.7.1.1, § 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Section 2.3.7 does not apply to swimming pools and health baths, to enclosed waters that are treated or used for therapeutic purposes, or to artificially created enclosed waters separated from surface water and groundwater (art. 2.3.7.1.1, § 3).","evidenceIds":["e4"]}],"timing":[{"text":"No later than 31 March of each calendar year; article version from 15 May 2008.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 2.3.7.2.1 in its version from 15 May 2008 and art. 2.3.7.1.1 in its version from 1 January 2019, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists them as (15/05/2008 - ...) and (01/01/2019 - ...) with the same wording. The authentic Belgian Official Gazette text was not checked.","Related rules not stated here: art. 2.3.7.2.2 (version from 1 June 2023) requires a draft list of bathing waters to be announced for public consultation at least three months before the designation decision, with a thirty-day period for proposals, comments or complaints; art. 2.3.7.2.3 requires the designation decision to be published in the Belgian Official Gazette and made known locally (lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a).","A duty of the Flemish ministers; it imposes nothing on a construction company.","LR5 improvement 2026-12-25: the title names art. 2.3.7.2.1 and section 2.3.7; the scope of the section (art. 2.3.7.1.1, §§ 2 and 3) is stated as a condition and an exception, and the consultation and publication rules of arts. 2.3.7.2.2 and 2.3.7.2.3 are named. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200

- inputSha256: `46ee7761659e29bc86f5bf894cf20a3542f40a01f167eb91500f604fcd7b7f6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (cited), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (context), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (context), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f571e90fb394a2356df34c23 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6ad620e55d7ca9b37cffb095 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ad4f376a7ea5bdb7973ea7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200","kind":"definition","title":"Scope of VLAREM II section 6.2.2 on non-classified discharges (art. 6.2.2.1.1 § 1, version from 4 October 2014): the section governs the discharge of domestic wastewater from dwellings, of other domestic wastewater up to 600 m³ a year, of non-polluted rainwater and of non-polluted dewatering water, and the operation and maintenance of individual pre-treatment installations, in municipalities whose municipal zoning plan is definitively adopted; the conditions for other domestic wastewater above 600 m³ a year (rubric 3) are in part 4 (§ 3), and the discharge of dewatering water classified under rubric 3.8 falls under chapter 4.2 of part 4","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"1° huishoudelijk afvalwater afkomstig van woongelegenheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"3° niet-verontreinigd hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf77ef008f2f82df17f6226","versionStart":"2014-10-04","quote":"De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden,"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"De volgende inrichtingen zijn niet ingedeeld in deze rubriek:"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6ad620e55d7ca9b37cffb095","versionStart":"2014-10-04","quote":"ART. 6.2.2.1.1. (vanaf 2014-10-04)"}],"actor":{"text":"Anyone discharging the listed non-classified waters, and anyone operating or maintaining an individual pre-treatment installation.","evidenceIds":["e1","e6","e12"]},"action":{"text":"Applies the discharge conditions of section 6.2.2 to these discharges and to the operation and maintenance of individual pre-treatment installations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The discharge takes place in a municipality whose municipal zoning plan has been definitively adopted.","evidenceIds":["e7","e12"]},{"text":"Section 6.2.2 is headed as covering non-classified discharges of rainwater, dewatering water, domestic wastewater from dwellings and other domestic wastewater up to 600 m³ a year in such a municipality.","evidenceIds":["e12"]},{"text":"Consistent with this scope, rubric 3 of the classification list (note 2) lists as not classified the discharge of domestic wastewater from dwellings, of other domestic wastewater up to 600 m³ a year (each with any treatment installation belonging to it) and of dewatering water exempted under rubric 53.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The conditions that the discharge of domestic wastewater other than from dwellings with a flow above 600 m³ a year, as meant in rubric 3 of the classification list, must meet are in part 4 of the decree (art. 6.2.2.1.1 § 3); chapter 4.2 of part 4 applies to domestic wastewater as meant in rubric 3.2 (art. 4.2.1.1). The classes of rubric 3.2 are stated in lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d.","evidenceIds":["e8","e13","e15"]},{"text":"Rubric 3.8 classifies the discharge of dewatering water from a dewatering classified under rubric 53.1, 1°, 53.2 or 53.5, and lists cases that are not classified in that rubric. Chapter 4.2 of part 4 applies to the discharge of dewatering water as meant in rubric 3.8 (art. 4.2.1.1, version from 8 April 2025), and art. 4.2.9.1 applies to it; such a classified discharge is therefore not a non-classified discharge within section 6.2.2. The cases that rubric 3.8 does not classify, and the classes of rubric 3.8, are stated in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac and lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506.","evidenceIds":["e12","e13","e14","e16","e17","e18"]}],"timing":[{"text":"Art. 6.2.2.1.1 stands in its version from 4 October 2014, which the Codex copy of the versions in force on 13 December 2026 still prints; no later version was found in the archive.","evidenceIds":["e1","e19"]}],"quantities":[{"text":"600 m³ a year for domestic wastewater other than from dwellings.","evidenceIds":["e3","e8","e10"]}],"limitations":["Sources: art. 6.2.2.1.1 §§ 1 and 3 (version from 4 October 2014) and the heading of section 6.2.2 from the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995); arts. 4.2.1.1 and 4.2.9.1 § 1 in their versions from 8 April 2025; rubric 3 note 2 a), b) and h) and rubric 3.8 from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026). The Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) prints art. 6.2.2.1.1 in its version from 4 October 2014 with the quoted wording. Later versions of the classification list and the authentic Official Gazette texts were not read.","The rule of § 2 of the article (domestic wastewater not included in a treatment zone) is stated in lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1. The conditions for non-classified dewatering water are in art. 6.2.2.1.2 § 5 (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, with scope and context in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac); the dewatering cascade for subrubric 53.2 is stated in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c.","Rubric 3 note 2 h) leaves unclassified the discharge of dewatering water 'exempted in rubric 53'; rubric 53 itself is quoted in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac. Whether a given discharge of dewatering water is classified depends on rubrics 3.8 and 53 and on the facts; this record does not decide it.","Section 6.2.1 (arts. 6.2.1.1 to 6.2.1.4) is repealed (Codex heading: art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012); the older order of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 does not bound this scope.","In municipalities without a definitive zoning plan other rules apply that were not read here.","For Flie: a site that uses dewatering can record whether the water is discharged and where, as company-entered data; Flie must not decide that water is 'non-polluted', that a discharge is not classified or that the cascade was followed.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only the scope of section 6.2.2 (art. 6.2.2.1.1 § 1) with its boundaries towards part 4 (§ 3 and rubric 3.8).","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: scope of section 6.2.2 (art. 6.2.2.1.1 § 1) with the referral of § 3."}]}
```

## lk-dc50d988-4eeb-4ec5-a9bc-73165921a779

- inputSha256: `9b56bd8f587795e153b9c86073b6ca25457b2d30d2fb0c71010ca66712444f15`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (cited), flemish-sewage-plant-discharge-decree-2014/p-3f7766a88ca0688e33c65514 (cited), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (cited), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (context), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779","kind":"threshold","title":"Flemish Government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant, art. 2, § 1, first to third subparagraphs (Codex version from 1 January 2019): to judge the discharge of industrial wastewater from a temporary or permanent discharge onto a public sewage treatment plant (RWZI), a thorough evaluation of its connectability is required when, for diluted wastewater (average BOD below 100 mg/l), the permitted daily flow exceeds 200 m³/d or exceeds 2.5 % of the capacity of the plant's biological line (but with a minimum of 20 m³/d), or, for undiluted wastewater, the permitted daily flow exceeds 2.5 % of that capacity (but with a minimum of 20 m³/d) or the load exceeds 15 % of the plant's design BOD load or 5 % of its design COD, suspended-solids, total nitrogen or total phosphorus load","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"§ 1.Voor de beoordeling van de lozing van bedrijfsafvalwater op een RWZI dat afkomstig is van een tijdelijke of permanente lozing, is een grondige evaluatie vereist van de aansluitbaarheid op de RWZI als het bedrijfsafvalwater aan bepaalde criteria voldoet."},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"Voor verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:\n1° Qverg > 200 m3/d;\n2° Qverg >2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d)."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"Voor niet-verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:\n1° Qverg > 2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d);\n2° een vracht van meer dan 15 % van de ontwerp-BZV-vracht van de RWZI;\n3° een vracht van meer dan 5 % van de ontwerp-CZV-vracht van de RWZI;\n4° een vracht van meer dan 5 % van de ontwerp-ZS-vracht van de RWZI;\n5° een stikstofvracht van meer dan 5 % van de ontwerpvracht aan totaal stikstof van de RWZI;\n6° een fosforvracht van meer dan 5 % van de ontwerpvracht aan totaal fosfor van de RWZI."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;\n23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is"},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-30714ca56bbea108fc0ca32f","versionId":"1380029","versionStart":"2019-01-01","quote":"§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:"}],"actor":{"text":"Not named: the paragraph requires a thorough evaluation without saying who carries it out. The criteria concern an operator discharging industrial wastewater onto a public sewage treatment plant, through the permitted daily flow ('Qverg': the permitted daily flow that the operator may discharge, art. 1, 22°).","evidenceIds":["e1","e4"]},"action":{"text":"A thorough evaluation of the connectability of the discharge to the public sewage treatment plant is required when at least one of the criteria for the type of wastewater is met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Diluted wastewater (average BOD below 100 mg/l, art. 1, 23°): at least one of a permitted daily flow above 200 m³/d, or above 2.5 % of the capacity of the biological line (but with a minimum of 20 m³/d). The capacity of the biological line is the flow per day for which the biological line of the plant is dimensioned (art. 1, 21°).","evidenceIds":["e2","e4","e5"]},{"text":"Undiluted wastewater: at least one of a permitted daily flow above 2.5 % of the capacity of the biological line (but with a minimum of 20 m³/d); a load of more than 15 % of the design BOD load; more than 5 % of the design COD load; more than 5 % of the design suspended-solids load; a nitrogen load of more than 5 % of the design total-nitrogen load; a phosphorus load of more than 5 % of the design total-phosphorus load.","evidenceIds":["e3"]},{"text":"Other industrial wastewater may in principle be discharged onto a public sewage treatment plant if the operation of the plant or the transport to it is not disturbed (art. 2, § 2).","evidenceIds":["e6"]},{"text":"VLAREM II art. 4.2.2.3.1, 7° makes the criteria of arts. 2 and 3 of this decree the rules for judging a discharge of industrial wastewater onto a sewage treatment plant (wording given by art. 36 of this decree).","evidenceIds":["e7"]}],"quantities":[{"text":"Diluted wastewater: average BOD below 100 mg/l; permitted daily flow above 200 m³/d or above 2.5 % of the biological line capacity (minimum 20 m³/d). Undiluted wastewater: above 2.5 % of the biological line capacity (minimum 20 m³/d), or loads above 15 % (BOD) or 5 % (COD, suspended solids, total nitrogen, total phosphorus) of the design loads.","evidenceIds":["e2","e3","e4"]}],"limitations":["Read in the archived Codex Vlaanderen copy of the decree (flemish-sewage-plant-discharge-decree-2014): art. 2 and art. 1 in their versions from 1 January 2019 and art. 36 in its version from 19 April 2014, all without end date in that copy. The authentic Belgian Official Gazette text was not checked.","The aspects assessed in the thorough evaluation (art. 2, § 1, fourth subparagraph, 1° to 6°: proper operation of the plant, processability, disconnection of diluted or treated wastewater, transport, dangerous substances, specific investment and operating measures) and art. 3 (emergency connections) are not stated here. The paragraph does not say who carries out the evaluation or what follows from it.","The VLAREM II discharge conditions that refer to these criteria are in lk-713c7116-fd45-48bb-9d26-45caa4531473.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the thorough-evaluation criteria of art. 2, § 1 of the decree of 21 February 2014 for diluted and undiluted wastewater, with art. 2, § 2 as context. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e2"],"note":"Atomic successor: art. 2 of the decree of 21 February 2014 (thorough-evaluation criteria) referred to by art. 4.2.2.3.1, 7°."}]}
```

## lk-f80622b4-a288-4de8-9d82-02193918dd5d

- inputSha256: `a169cbbe7e337b9689248c6e9ac37f81109def1330d7fadeffe27f0d80c6696c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f80622b4-a288-4de8-9d82-02193918dd5d","kind":"threshold","title":"VLAREM II annex 1 (classification list), rubric 3.4 (version from 3 November 2026): discharging industrial wastewater, without treatment in a wastewater treatment installation, is classified by flow: up to and including 2 m³/h class 3 if the wastewater contains no dangerous substances of annex 2C in concentrations above the classification criteria of art. 3 of annex 2.3.1, class 2 if it does; more than 2 up to and including 100 m³/h class 2; more than 100 m³/h class 1; separating components of the aqueous medium on the basis of the difference in density (for example a hydrocarbon separator or grease trap), except centrifuges, is not a classified installation under rubric 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | 1° | tot en met 2 m3/h:\n3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3\n3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T\n3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T\n3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges"}],"actor":{"text":"Whoever discharges industrial wastewater without treatment in a wastewater treatment installation; the classification list names no actor.","evidenceIds":["e1"]},"action":{"text":"The discharge falls in the class set by its flow and, up to 2 m³/h, by its content of dangerous substances.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Up to and including 2 m³/h: class 3 if the wastewater contains no dangerous substances in concentrations above the classification criteria, class 2 if it contains one or more of them in a higher concentration; more than 2 up to and including 100 m³/h: class 2; more than 100 m³/h: class 1.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Not classified under rubric 3 (remark 2, e)): separating components present in the aqueous medium on the basis of the difference in density between the polluted components and the aqueous medium (for example a hydrocarbon separator or grease trap), except centrifuges.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Flow bands: up to and including 2 m³/h; more than 2 up to and including 100 m³/h; more than 100 m³/h.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen copy of annex 1, rubrics 2 and 3 (flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03), version from 3 November 2026; later versions were not checked. The authentic Belgian Official Gazette text was not checked.","The letters in the columns after the class (such as M, T, A and M2) and the legal consequences of each class are not interpreted here. Remark 2 of rubric 3 lists other discharges and installations that are not classified (a) to j)); only e) is stated here. The remark to rubric 3.4 on parameters whose classification criterion is below the reporting limit is not stated.","The general conditions for discharging such wastewater into the public sewer are in lk-713c7116-fd45-48bb-9d26-45caa4531473.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the classification of rubric 3.4 and the density-separation exception of rubric 3, remark 2, e). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e1","e2"],"note":"Atomic successor: annex 1, rubric 3.4 classification and rubric 3, remark 2, e)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (cited by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-1995 p-1bf77ef008f2f82df17f6226 (cited by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 3. De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit.
```

### flemish-vlarem-ii-1995 p-cbea27a63f47bcc5017927a3 (context by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.5.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f571e90fb394a2356df34c23 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 5bis.19.8.4.6.2. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6ad620e55d7ca9b37cffb095 (cited by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ad4f376a7ea5bdb7973ea7b5 (context by lk-2c2bb4e9-62f9-4db4-b9a0-42ac334c1be1, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-ca218ef03b41c02d4bdccda2 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725)

```text
ART. 5.32.5bis.2. (vanaf 2014-02-22)
Het geluidzorgsysteem, vermeld in artikel 5.32.5bis.1., eerste lid, bestaat uit maatregelen die betrekking hebben op het onderhoud en de kalibratie van de zalen, en op instellingen van het digitale geluidsysteem. Dat geluidzorgsysteem bevat ook meet- en registratieverplichtingen, indicatieve geluidsniveaus en maatregelen die de bewustmaking van de bioscoopbezoeker beogen.
```

### flemish-vlarem-ii-1995 p-f3c31035d6bd16f1f0309ea1 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725)

```text
ART. 4.2.2.3.1. (vanaf 2014-04-19)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :
1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;
2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;
3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;
4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;
5° in het geloosde bedrijfsafvalwater worden de volgende gehaltes niet overschreden :
a) 1 g/l zwevende stoffen;
b) 0,5 g/l stoffen, extraheerbaar met petroleumether;
6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :
a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
b) de leidingen kunnen beschadigen of verstoppen;
c) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;
d) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;
7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-babac1b7475ab9c097dcd10e (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725)

```text
ART. 1.2.2bis.1. (vanaf 2014-10-02)
...
```

### flemish-sewage-plant-discharge-decree-2014 p-200fc8e16e24fda813b5f2de (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
Het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, gewijzigd bij het besluit van de Vlaamse Regering van 29 mei 2009, en de omzendbrief LNW 2005/01 met betrekking tot verwerking van het bedrijfsafvalwater via de openbare zuiveringsinfrastructuur van 23 september 2005, worden opgeheven.
Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig.
```

### flemish-sewage-plant-discharge-decree-2014 p-15128e1911ae8518f0c7f65f (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:
"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.".
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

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

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-a0aeede0-3e44-43cd-99b8-f90a41631124, lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cb76c6223931f657d2208031 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
Afdeling 4.3.2. Indirecte lozing in grondwater van bedrijfsafvalwater dat stoffen van lijst II van bijlage 2B bevat
4.3.2.1.
4.3.2.1. (06/10/2024 - ...)
4.3.2.2.
4.3.2.2. (06/10/2024 - ...)
4.3.2.3.
4.3.2.3. (06/10/2024 - ...)
Afdeling 4.3.3. Indirecte lozing in grondwater van huishoudelijk afvalwater
4.3.3.1.
4.3.3.1. (08/04/2025 - ...)
Afdeling 4.3.4 Metingen en controle
Subafdeling 4.3.4.1 Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.3.4.1.1.
4.3.4.1.1. (06/10/2024 - ...)
HOOFDSTUK 4.4. BEHEERSING VAN LUCHTVERONTREINIGING
Afdeling 4.4.1. Algemene bepalingen
4.4.1.1.
4.4.1.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ce52cfd9497f351fdaef3518 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
4.4.1.2.
4.4.1.2. (... - ...)
Afdeling 4.4.2. Algemene installatievoorschriften
BBT
4.4.2.1.
4.4.2.1. (04/10/2014 - ...)
Evacuatie afvalgassen
4.4.2.2.
4.4.2.2. (23/02/2017 - ...)
Minimumhoogte schoorstenen of geleide kanalen
4.4.2.3.
4.4.2.3. (23/02/2017 - ...)
Mededelingsplicht
4.4.2.4.
4.4.2.4. (04/10/2014 - ...)
Overgangsregeling voor bestaande installaties
4.4.2.5.
4.4.2.5. (04/10/2014 - ...)
Afdeling 4.4.3. [Emissiegrenswaarden (verv. BVR 16 mei 2014, art. 84, I: 6 oktober 2014)]
4.4.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-081202e24445298f0ca0ddb3 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
4.4.3.1. (23/02/2017 - ...)
4.4.3.2.
4.4.3.2. (23/02/2017 - ...)
4.4.3.3.
4.4.3.3. (12/12/2026 - ...)
Afdeling 4.4.4. Meetstrategie en toetsing meetwaarden
4.4.4.1.
4.4.4.1. (01/10/2019 - ...)
4.4.4.2.
4.4.4.2. (01/10/2019 - ...)
4.4.4.3.
4.4.4.3. (03/09/2022 - ...)
4.4.4.4.
4.4.4.4. (01/10/2019 - ...)
4.4.4.5.
4.4.4.5. (23/02/2017 - ...)
Afdeling 4.4.5. Wintersmogperiodes
4.4.5.1.
4.4.5.1. (04/10/2014 - ...)
4.4.5.2.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4bf4b06b5480e65b89710d1e (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
- "lichthinder": hinder tengevolge van kunstlicht;
- "klemtoonverlichting": verlichting, bedoeld om de aandacht te trekken of om het verlichte onderwerp te accentueren;
- "lichtreclame": door middel van lichtgevende boodschappen de aandacht vestigen op een produkt, een merknaam of de naam van een inrichting.
DEFINITIES LUCHTVERONTREINIGING (deel 2, 3, 4, 5 en 6)
ALGEMENE DEFINITIES LUCHTVERONTREINIGING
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
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-13f7484cf3f6215e8987e104 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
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
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m³).uur, tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-cd775e2d40ac5f12f7873719 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn
dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van
3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-4f3807181f38505007c5be9e (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 78. (vanaf )
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d27c00e9d8f4e15d0b3214ea (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
Artikel 4.4.1.1 van hetzelfde besluit wordt opgeheven.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-83d9f37470dff643eebecfed (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 79. (vanaf )
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-e92f30b30f50da32d0137861 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
45° rubriek 60 wordt vervangen door wat volgt:
“
60. | Geheel of gedeeltelijk opvullen van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers Opmerking: Indien afvalstoffen worden gebruikt voor de opvulling geldt rubriek 2. Het grondverzet en het gebruik van uitgegraven bodem, niet verontreinigde bagger- en ruimingsspecie of grondstoffen die overeenkomstig het VLAREMA voldoen aan de voorwaarden voor het gebruik als bodem in het kader van functionele ophogingen en aanvullingen, boven het maaiveld, voor het bouwrijp maken van terreinen of voor de realisatie van een grond- of bouwwerk valt niet onder deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren en/of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
1° | met een capaciteit van 1000 tot en met 10.000 m³ | 2 | N,O,W
2° | met een capaciteit van meer dan 10.000 m³ | 1 | N,O,W | | | | O
“;
46° in rubriek 61.2, 2°, wordt in de vierde kolom de letter “, W” opgeheven;
47° er wordt een rubriek 62 toegevoegd, die luidt als volgt:
“
62. 62.1. 62.2. | Aquacultuur Intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.) 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer De introductie van uitheemse soorten of translocatie van plaatselijk niet-voorkomende soorten in aquacultuurvoorzieningen zoals bepaald in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • soorten opgenomen in bijlage IV van de verordening aquacultuur • sierwaterdieren of - planten in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006 of in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie (Er kan overlapping zijn met rubriek 62.1.) 1° in gesloten aquacultuurvoorziening 2° in open aquacultuurvoorziening | 2 1 2 1 | M, A M M, A M | N N | | J, R
”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0366ee35219b9ec3681ac598 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 45. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in “Definities afvalstoffenverwerking (hoofdstuk 5.2.)” worden de volgende wijzigingen aangebracht:
a) in “Verbrandingsinrichtingen voor afvalstoffen” wordt in de definitie van “verbrandingsinrichting” het woord “rookgas” vervangen door het woord “afgas”;
b) in “Verbrandingsinrichtingen voor afvalstoffen” wordt in de definitie van “vliegas” het woord “rookgassen” vervangen door het woord “afgassen”;
c) in “Verbrandings- en meeverbrandingsinstallaties voor afvalstoffen” wordt in de definitie van “residu” het woord “rookgassen” vervangen door het woord “afgassen”;
d) in “Verbrandings- en meeverbrandingsinstallaties voor biomassa-afval” wordt de definitie van “verontreinigd behandeld houtafval” vervangen door wat volgt:
“-“verontreinigd behandeld houtafval”:
houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;”;
e) de definities “dierlijk afval”, die bestaan uit de definitie “natuurlijk vet” tot en met de definitie “scheiding” worden opgeheven;
2° in “Definities emissiejaarverslag (hoofdstuk 4.1)” wordt de definitie van “geleide emissie” vervangen door wat volgt:
“- ”geleide emissie”:
een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;”;
3° in “definities gassen” worden de volgende wijzigingen aangebracht:
a) vanaf 1 juni 2015 wordt het opschrift “definities gassen” vervangen door het opschrift “definities behandelen van gassen (hoofdstuk 5.16)”;
b) vanaf 1 juni 2015 worden de definities van “open opslagplaats”, “gesloten opslagplaats”, “opslagcapaciteit”, “stockeringszone”, “veiligheidscherm (opslag van gassen in verplaatsbare recipiënten)”, “inhoudsvermogen van de houders” en “veiligheidsscherm (opslag van gassen in vaste houders)” opgeheven;
c) de definitie van "kwetsbare locatie" wordt vervangen door wat volgt:
“- "kwetsbare locatie": een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.”;
d) de hoofding “Aardgastankstations” en de definities van “aardgastankstations” en “aardgasopslag” worden opgeheven;
e) de volgende definitie wordt toegevoegd:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7bade611da3bdb21f803c7c2 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
“-“lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.”;
4° in “Definities koelinstallaties” wordt de definitie “relatief lekverlies” vervangen door wat volgt:
“- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie (kg).”;
5° in “Definities luchtverontreiniging (hoofdstukken 2.5, 4.4, 5.20, 5.43 en 6.6.)”, “Algemeen”, worden de volgende wijzigingen aangebracht:
a) de zinsnede “Definities luchtverontreiniging (hoofdstukken 2.5, 4.4, 5.20, 5.43 en 6.6.)” wordt vervangen door de zinsnede “Definities luchtverontreiniging (delen 3, 4, 5 en 6)”;
b) in de definitie van “Nm³” wordt het getal “273” vervangen door het getal “273,15”;
c) de definitie van “geleide emissie” wordt vervangen door wat volgt:
“- “geleide emissie”:
een emissie afkomstig van een schoorsteen waarvoor welbepaalde fysische kenmerken bestaan (ligging, hoogte, diameter) en waarvan het debiet kan worden bepaald;”;
d) de volgende definities worden toegevoegd:
“- “sfeerverwarmer”:
vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
- “referentiemeetmethode”: methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.”;
6° vanaf 1 juni 2015 wordt het opschrift “Definities gevaarlijke producten (productie en opslag) (hoofdstukken 4.1., 5.17., en 6.5.)” vervangen door het opschrift “Definities gevaarlijke producten en brandbare vloeistoffen (hoofdstukken 4.1, 5.17, en 6.5 en afdelingen 5.6.2 en 5.6.3)” en worden de volgende wijzigingen aangebracht:
a) tussen het opschrift en de subtitel “Gevaarlijke Producten” wordt er een subtitel “Gevaarlijke gassen” met de volgende definities ingevoegd:
“ - "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4f3bd8be8e856e26bcdb2913 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.2.8.3.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolering of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4f0c3610572f225759024bb0 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.4.1.1. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66d7113220267246a139a75c (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33)

```text
ART. 4.4.2.1. (vanaf 2014-10-04)
De installaties worden ontworpen, gebouwd en geëxploiteerd volgens een code van goede praktijk zodat de luchtverontreiniging die van die installaties afkomstig is, maximaal wordt beperkt en indien mogelijk zelfs wordt voorkomen. De installaties worden daarvoor uitgerust en geëxploiteerd met middelen ter beperking van de emissies die met de beste beschikbare technieken overeenkomen. De emissiebeperkende maatregelen zijn gericht op zowel een vermindering van de massaconcentratie als een vermindering van de massastromen van de installatie uitgaande luchtverontreiniging. Daarbij wordt in het bijzonder rekening gehouden met:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° maatregelen ter vermindering van de hoeveelheid afgas, zoals inkapselen van installatiedelen en doelgericht opvangen van stromen afgas;
2° maatregelen ter optimalisering van de gebruikte stoffen en energie;
3° maatregelen ter optimalisering van de handelingen voor opstarten en stilleggen en overige bijzondere bedrijfsomstandigheden.
Voor bestaande installaties wordt bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken, vermeld in het eerste lid, rekening gehouden met:
1° de technische kenmerken van de inrichting;
2° de gebruiksgraad en de residuele levensduur van de inrichting;
3° de aard en het volume van de verontreinigende emissies van de inrichting;
4° de wenselijkheid om geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdend met de economische situatie van de ondernemingen die tot de betrokken categorie behoren.
```

### flemish-vlarem-ii-1995 p-126aea1bd03615119ea944ab (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 2. De nazorgactiviteiten omvatten minstens de volgende punten :
1° de instandhouding en het onderhoud van de volgende infrastructuur : de omheining en toegangspoorten; de wegenis op het afgewerkte terrein;
2° het beheer van de begroeiing;
3° de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds eventuele zettingen en erosie na te gaan, met inbegrip van eventuele herstelwerkzaamheden;
4° de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5° de instandhouding, het onderhoud en de exploitatie van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6° de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7° de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-a494f39963e0c7188997d67c (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 3. Bij het beëindigen van de definitieve afwerking van de stortplaats legt de exploitant een nazorgplan ter goedkeuring voor. Het nazorgplan dient minstens de volgende punten te bevatten :
1° een tijdschema voor het uitvoeren van de in de vergunning opgelegde controles en metingen;
2° een werkplan voor het uitvoeren van de nazorgactiviteiten vermeld in § 2.
```

### flemish-vlarem-ii-1995 p-22658fa13535e8b810aba256 (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 4. Het nazorgplan wordt goedgekeurd door de Openbare Vlaamse Afvalstoffenmaatschappij inzake de controle en de metingen van het grondwater en door de toezichthoudende overheid inzake alle andere punten.
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-b0b831da3c4246752330e22c (cited by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 5. Het goedgekeurde nazorgplan maakt deel uit van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de stortplaats.
```

### flemish-vlarem-ii-1995 p-dc72be728b176b3805d2b9d9 (context by lk-a494f399-63e0-4718-a997-d67ca7c49b1c)

```text
§ 6. Indien naar aanleiding van de uitvoering van de nazorgactiviteiten nadelige gevolgen voor het milieu worden ontdekt, stelt de exploitant onverwijld de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij hiervan in kennis. Hij vermeldt ook de aard en het tijdstip van uitvoering van de voorgenomen corrigerende maatregelen. Deze maatregelen, door de exploitant te bekostigen dienen, naargelang het grondwateraspecten betreft of andere aspecten, de goedkeuring van de Openbare Vlaamse Afvalstoffenmaatschappij of van de toezichthoudende overheid te dragen. Indien de exploitant de aldus al of niet gewijzigde maatregelen niet zelf uitvoert of laat uitvoeren binnen de gestelde termijn, kan de Openbare Vlaamse Afvalstoffenmaatschappij de bedoelde maatregelen laten uitvoeren voor rekening van de exploitant.
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cbc7c775456b8f2dc64fc11f (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
5.30.0.2.
5.30.0.2. (... - ...)
5.30.0.3.
5.30.0.3. (19/04/2013 - ...)
5.30.0.4.
5.30.0.4. (02/10/2014 - ...)
5.30.0.5.
5.30.0.5. (19/04/2013 - ...)
5.30.0.6.
5.30.0.6. (04/10/2014 - ...)
5.30.0.7.
5.30.0.7. (23/02/2017 - ...)
5.30.0.7bis.
5.30.0.7bis. (05/09/2016 - ...)
5.30.0.8.
5.30.0.8. (31/03/2012 - ...)
[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]
5.30.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2a88a5a66c2f693425aeb5a2 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.1.1. (... - ...)
5.30.1.2.
5.30.1.2. (... - ...)
5.30.1.3.
5.30.1.3. (01/10/2019 - ...)
5.30.1.4.
5.30.1.4. (31/03/2012 - ...)
[Afdeling 5.30.2. Asfaltbetoncentrales (verv. BVR 16 mei 2014, art. 318, I: 4 oktober 2014)]
5.30.2.1.
5.30.2.1. (04/10/2014 - ...)
5.30.2.2.
5.30.2.2. (05/09/2016 - ...)
5.30.2.3.
5.30.2.3. (05/09/2016 - ...)
5.30.2.4.
5.30.2.4. (04/10/2014 - ...)
5.30.2.5.
5.30.2.5. (04/10/2014 - ...)
5.30.2.6.
5.30.2.6. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5bc786d2a6a49d8e08f51174 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd8809d6ece6341821f83a76 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-275e49bd8df7f0ca815c6177 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4b1778db45aaf2278b98e1 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-34030665bb225dc0df366df5 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft.
In zoverre de bepalingen waarop de afwijking betrekking heeft tevens zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt ze ook voor deze vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3770b179f1c045d1e83b1efb (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De afwijking, vermeld in het eerste lid, is geldig tot een van de volgende gevallen zich voordoet :
1° de geldigheidsduur van de omgevingsvergunning waarop ze betrekking heeft verstrijkt;
2° als de afwijking voor een beperkte termijn is verleend : bij het verstrijken van die termijn;
3° als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, als gevolg van :
a) een evaluatie als vermeld in artikel 1.4.1.1 of 1.4.2.1, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
b) een verzoek of ambtshalve initiatief tot bijstelling van het voorwerp of de duur van de omgevingsvergunning, vermeld in artikel 83 van het decreet van 25 april 2014, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
4° de voorwaarden waarvan afwijking is verleend, worden opgeheven of vervangen door andere voorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a2927a31bad7d07e3db97ef (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.2. (vanaf 2017-02-23)
De afdeling Milieu, bevoegd voor de omgevingsvergunning, onderzoekt de ontvankelijkheid en volledigheid van de afwijkingsaanvraag.
Bij het onderzoek naar de ontvankelijkheid en volledigheid wordt nagegaan of de afwijkingsaanvraag de gegevens, vermeld in artikel. 1.2.2ter.1, § 2, bevat.
Als de afwijkingsaanvraag onvolledig is, vraagt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de aanvrager met een beveiligde zending de ontbrekende gegevens of documenten binnen een termijn van dertig dagen, die ingaat op de dag na de datum van de verzending van het volledigheidsverzoek, bij de aanvraag te voegen.
Het resultaat van het onderzoek naar de ontvankelijkheid en volledigheid van de afwijkingsaanvraag wordt met een beveiligde zending meegedeeld aan de aanvrager binnen een termijn van dertig dagen, die ingaat vanaf de dag na de datum waarop de aanvraag is ingediend of vanaf de dag na de datum waarop de ontbrekende gegevens en documenten zijn ontvangen.
Als de aanvrager nalaat de ontbrekende gegevens of documenten, vermeld in het derde lid, binnen de termijn van dertig dagen bij de afwijkingsaanvraag te voegen, wordt de afwijkingsaanvraag van rechtswege als onvolledig beschouwd.
Als de afwijkingsaanvraag onontvankelijk of onvolledig is, wordt de procedure definitief stopgezet.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9fd31ffcfaa296b934e1f92 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.3. (vanaf 2017-02-23)
Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels en voor afwijkingsaanvragen als vermeld in artikel 1.4 van titel III van het VLAREM, zal de afdeling Milieu, bevoegd voor de omgevingsvergunning, op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de aanvraag ontvankelijk en volledig is, de aanvraag ter beschikking stellen van de betrokken gemeente, met de opdracht om een openbaar onderzoek in te stellen.
Voor de organisatie van het openbaar onderzoek zijn de bepalingen van titel 3, hoofdstuk 5, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning van overeenkomstige toepassing, waarbij :
1° de vergunningsaanvraag of de aanvraag tot omgevingsvergunning moet worden gelezen als de afwijkingsaanvraag;
2° de vergunningsaanvrager moet worden gelezen als de aanvrager van de afwijkingsaanvraag.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bfee2d0b8d5db9062645182e (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.4. (vanaf 2017-02-23)
Op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is, stelt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de afwijkingsaanvraag ter beschikking van de GOVC, vermeld in artikel 40 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, brengt aan de GOVC advies uit binnen een termijn van zestig dagen vanaf de dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is. De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan als ze dat noodzakelijk acht, het advies inwinnen van de adviesinstanties, vermeld in artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als de aanvrager bij het indienen van de afwijkingsaanvraag vraagt om gehoord te worden, wordt hij gehoord door de GOVC.
De GOVC brengt op basis van het aanvraagdossier, het advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en, in voorkomend geval, de adviezen die deze afdeling heeft ingewonnen, een advies uit binnen een termijn van negentig dagen vanaf de dag na de datum waarop de afwijkingsaanvraag aan haar ter beschikking is gesteld.
Voor de toepassing van dit artikel zetelen in de GOVC naast de personen, vermeld in artikel 40, § 1, 1° tot en met 4°, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, de adviesinstanties die over de afwijkingsaanvraag een advies hebben uitgebracht.
```

### flemish-sewage-plant-discharge-decree-2014 p-3f7766a88ca0688e33c65514 (cited by lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§ 1.Voor de beoordeling van de lozing van bedrijfsafvalwater op een RWZI dat afkomstig is van een tijdelijke of permanente lozing, is een grondige evaluatie vereist van de aansluitbaarheid op de RWZI als het bedrijfsafvalwater aan bepaalde criteria voldoet.
Voor verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:
1° Qverg > 200 m3/d;
2° Qverg >2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d).
Voor niet-verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:
1° Qverg > 2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d);
2° een vracht van meer dan 15 % van de ontwerp-BZV-vracht van de RWZI;
3° een vracht van meer dan 5 % van de ontwerp-CZV-vracht van de RWZI;
4° een vracht van meer dan 5 % van de ontwerp-ZS-vracht van de RWZI;
5° een stikstofvracht van meer dan 5 % van de ontwerpvracht aan totaal stikstof van de RWZI;
6° een fosforvracht van meer dan 5 % van de ontwerpvracht aan totaal fosfor van de RWZI.
De volgende aspecten worden geëvalueerd bij de grondige evaluatie van de aansluitbaarheid op de RWZI:
1° de goede werking, namelijk de naleving van de VLAREM-effluentnormen, van de RWZI en de overige saneringsinfrastructuur: het lozen van bedrijfsafvalwater op een RWZI mag geen aanleiding geven tot het minder goed functioneren van de RWZI noch tot beschadiging of verstoring van de werking van het toevoerend rioleringsstelsel en de pompstations. Via ingrepen in het productieproces van de exploitant of door gerichte behandeling van het bedrijfsafvalwater kan ervoor gezorgd worden dat de goede werking van de saneringsinfrastructuur gevrijwaard wordt;
2° de goede verwerkbaarheid van het bedrijfsafvalwater: goed verwerkbaar bedrijfsafvalwater voldoet aan de voorwaarden voor goed verwerkbaar afvalwater, vermeld in artikel 4.2.2.3.1, derde lid, van het decreet van 18 juli 2003. Complementair afvalwater voldoet aan de voorwaarden voor complementair afvalwater vermeld in artikel 4.2.2.3.1, vierde lid, van het voormelde decreet, en neemt geen bijkomende capaciteit in op de RWZI. Als er onvoldoende beschikbare restcapaciteit is op de RWZI, kunnen voorwaarden, waarvoor redelijke overgangstermijnen kunnen vastgelegd worden, in de vergunning worden opgelegd;
3° het afkoppelen van vergaand gezuiverd of verdund bedrijfsafvalwater van de riolering en het lozen van dat bedrijfsafvalwater in een geschikt oppervlaktewater: als er een geschikt oppervlaktewater (natuurlijke of kunstmatige waterloop) in de nabijheid van het bedrijf ligt of bereikt kan worden via de regenwaterafvoerleiding of een kunstmatige afvoerweg voor hemelwater (bijvoorbeeld gracht), kan er volledig aan de bron worden gesaneerd en geloosd op oppervlaktewater. Ook grachten langs gewestwegen en provinciale wegen kunnen daarvoor ingeschakeld worden. Hierbij wordt rekening gehouden met de draagkracht en de bestemming van het ontvangende oppervlaktewater. Afhankelijk van de ernst van de verstoring, de bereikbaarheid van het geschikte oppervlaktewater en de haalbaarheid van de lozingsnormen voor rechtstreekse lozing in oppervlaktewater zullen daarvoor redelijke overgangstermijnen vastgelegd worden in de milieuvergunning;
4° het transport van het bedrijfsafvalwater naar de openbare rioolwaterzuiveringsinstallatie: dit mag geen toewijsbaar negatieve impact hebben op de kwaliteit van het oppervlaktewater door het veelvuldig overstorten van grote hoeveelheden ongezuiverd afvalwater. Voor geconcentreerde bedrijfsafvalwaters (BZV > 500 mg/l) zal dat aspect worden onderzocht. Het beschikken over voldoende buffercapaciteit voor het tijdelijk stopzetten van de lozing van het bedrijfsafvalwater op riolering bij inwerkingtreding van overstorten op het rioleringsstelsel kan daarvoor als bijzondere voorwaarde, waarvoor redelijke overgangstermijnen kunnen vastgelegd worden, in de vergunning worden opgelegd;
5° de geloosde gevaarlijke stoffen in het bedrijfsafvalwater: RWZI's zijn niet uitgebouwd voor de sanering van gevaarlijke stoffen, met uitzondering van fosfor P. Voor alle gevaarlijke stoffen is sanering aan de bron, progressieve vermindering en het halen van de milieukwaliteitsnormen het uitgangspunt. Voor gevaarlijke stoffen wordt aldus dezelfde aanpak gehanteerd voor oppervlaktewaterlozers als voor rioollozers. De lozing van gevaarlijke stoffen in concentraties boven het indelingscriterium, vermeld in artikel 3 van bijlage 2.3.1 van VLAREM II, is vergunningsplichtig;
6° de specifieke investeringsmaatregelen en de specifieke exploitatiemaatregelen: als de verwerking van het bedrijfsafvalwater op de RWZI specifieke investeringsmaatregelen of specifieke exploitatiemaatregelen vereist, worden de specifieke investeringskosten of de specifieke exploitatiekosten die daaruit voortvloeien, (mee)gefinancierd door de exploitant tenzij deze kosten opgenomen zijn in de berekening van Ev, zijnde de extra verwerkingskosten voor de sanering van afvalwater dat niet goed verwerkbaar is, als vermeld in artikel 4.2.2.3.1 van het decreet van 18 juli 2003. Voor bedrijven die op 31 december 2012 een vuilvracht loosden waarbij N1 < 600, N2 < 200, N3 < 400 én het vergunde geloosde debiet niet meer is dan 200 m3/d wanneer de gemiddelde BZV concentratie kleiner is dan 100 mg/l en lozen op een RWZI met onvoldoende capaciteit en hieraan nog steeds voldoen op het moment van de grondige evaluatie, kan voor wat betreft de specifieke investeringskosten een overgangsbepaling in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgenomen worden.
```

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (cited by lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (context by lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (cited by lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (context by lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725, lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
In dit besluit wordt verstaan onder:
1° de minister: de Vlaamse minister, bevoegd voor het leefmilieu;
2° dag: kalenderdag;
3° kennisgeving: een schriftelijke mededeling die gedaan kan worden door middel van een aangetekende brief met ontvangstbewijs of door afgifte tegen ontvangstbewijs;
4° het decreet van 18 juli 2003: het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
5° VLAREM I: het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
6° VLAREM II: het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° het besluit van de Vlaamse Regering van 28 juni 2002: het besluit van de Vlaamse Regering van 28 juni 2002 tot uitvoering van het titel IV, hoofdstuk II en titel V, hoofdstuk IV van het decreet van 18 juli 2003;
8° de VMM: de Vlaamse Milieumaatschappij, vermeld in artikel 10.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
9° de economische toezichthouder: de instantie die belast is met het economische toezicht, vermeld in artikel 10.2.3, § 1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
10° de nv Aquafin: de naamloze vennootschap, vermeld in artikel 2.6.1.1.1., § 1, van het decreet van 18 juli 2003;
11° de toezichthouder, bevoegd voor milieuhandhaving: de toezichthouder die bevoegd is voor milieuhandhaving, vermeld in artikel 12, 1°, van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
12° vergunning: een lozings- of omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, respectievelijk verleend overeenkomstig het decreet van 18 juli 2003 of het decreet van 25 april 2014 betreffende de omgevingsvergunning, of het bodemsaneringsattest ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;
14° saneringscontract: het contract, vermeld in artikel 2.6.2.1. en 2.6.2.2 van het decreet van 18 juli 2003 inzake de sanering van afvalwater dat niet afkomstig is van huishoudelijke activiteiten;
15° permanente lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003,dat afkomstig is uit normale bedrijfsactiviteiten gedurende de volledige en in principe ononderbroken looptijd van de vergunning voor exploitanten die het hele jaar door actief zijn, of tijdens de periodes van activiteit voor de exploitanten die slechts een gedeelte van het jaar activiteiten ontwikkelen;
16° tijdelijke lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003, dat afkomstig is uit normale bedrijfsactiviteiten gedurende al dan niet periodieke korte of middellange periodes als vermeld in de vergunning van de exploitant en die verschillend is van een permanente lozing;
17° de noodlozing: de lozing overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.2 van het decreet van 18 juli 2003;
18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
19° RWZI: openbare rioolwaterzuiveringsinstallatie voor de behandeling van afvalwater dat aangevoerd wordt via openbare riolen of collectoren als vermeld in de rubriek 3.6.4 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en overeenkomstig de beheersovereenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003, die geëxploiteerd wordt door de nv Aquafin ter uitvoering van de beleidstaken, vermeld in hoofdstuk 2.3 van VLAREM II;
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-4ae0a4f8416ac803c57031a6 (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 1. Deze afdeling heeft, overeenkomstig Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG en overeenkomstig artikel 1.7.2.2.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, als algemene doelstelling het behoud, de bescherming en de verbetering van de milieukwaliteit en de bescherming van de gezondheid van de mens, en is aanvullend op de andere doelstellingen van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-0b3c68a06d6e9aa2c15e8245 (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling.
```

### flemish-vlarem-ii-1995 p-d46b0b6145524409905c326a (cited by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
§ 3. Deze afdeling is niet van toepassing op :
1° zwembaden en gezondheidsbaden;
2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;
3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren.
```

### flemish-vlarem-ii-1995 p-4b8b63a1ba713ae89208397d (context by lk-bc0c5469-cbe9-4036-a6b0-5df8a7c49b06)

```text
ART. 2.6.0.1. (vanaf 2019-01-01)
De bepalingen van dit hoofdstuk worden vastgesteld in uitvoering van titel III, hoofdstuk 2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging.
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-cf64e87b-9f60-4e71-b2ac-b28fbd34e200)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

