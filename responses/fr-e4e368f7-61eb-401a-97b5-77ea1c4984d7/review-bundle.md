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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-df5211b6-97bf-4147-a795-cc1bc9e62d13

- inputSha256: `a228d0737ae34ac885f51c0ced57e7a4858887a74b87034862e058c739d05f76`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (cited), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df5211b6-97bf-4147-a795-cc1bc9e62d13","kind":"obligation","title":"Archived substitution list for environmentally hazardous substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"1° alkylfenolethoxilaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"2° PAK houdende minerale oliën."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl)."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"4° cadmium houdende pigmenten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen."}],"actor":{"text":"Operator within article 5.41.1.5 scope","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Substitute the enumerated substance groups to the maximum extent.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Sodium hypochlorite bleaching exception for high whiteness requirements and sensitive acrylic fabrics.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-df66a17f-420f-443e-bc04-79dfb8d51c13

- inputSha256: `3d08fff34aef40ad8196e6a584095246484662dc175b732b3ca22099c276f3bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (cited), flemish-vlarem-ii-1995/p-c939918421ef9bebe9b391cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df66a17f-420f-443e-bc04-79dfb8d51c13","kind":"exception","title":"Household wastewater discharge to artificial rainwater drainage","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df66a17f420f743e8c0479df","versionStart":"2008-08-01","quote":"Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1."}],"actor":{"text":"Party discharging household wastewater","evidenceIds":["e1"]},"action":{"text":"Archived provision permits discharge to artificial rainwater drainage under article 4.2.1.3 and the conditions of article 4.2.8.1.1.","evidenceIds":["e1"]},"conditions":[{"text":"Public road lacks public sewer and lawful discharge to a neighbouring watercourse is not possible.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22

- inputSha256: `9989763f31d1a6d293284027fd72fec9442e0b788932481d22533c8f7e60a19e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (context), flemish-vlarem-ii-1995/p-e0d4a4c29bd4285d81f5a785 (cited), flemish-vlarem-ii-1995/p-f62dbafeec4797d47ac46d90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22","kind":"prohibition","title":"REACH Annex XIV authorised-use restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0d4a4c29bd4285d81f5a785","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening."}],"actor":{"text":"Manufacturer, importer or downstream user","evidenceIds":["e1"]},"action":{"text":"Do not use a substance listed in Annex XIV for a specified use unless REACH article 56 provisions are satisfied.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-e0e11ee4-28aa-4599-9709-692cb578ca66

- inputSha256: `592d2a3ff161c87a4a07330097e3094ea672f6d9a6a95c1030ca10bffea70425`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-vlarem-ii-1995/p-f522ea02bfad44a43dd99d94 (cited), flemish-vlarem-ii-1995/p-e50cdda28c7dbd3483c85b83 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-e0e11ee4-28aa-4599-9709-692cb578ca66","kind":"definition","title":"VLAREM II annex 1, rubric 54 (artificial groundwater recharge, version from 3 November 2026 to 25 September 2027): infiltration into the saturated or unsaturated zone of rainwater that has not been in contact with polluting substances, infiltration via basins for public water supply and irrigation are not covered by rubric 54; other artificial recharge below 2,500 m³ a day is class 2 when the water enters wholly in the unsaturated zone or via an above-ground infiltration facility and class 1 when it enters at least partly in the saturated zone, and from 2,500 m³ a day it is class 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:\n| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N\n| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:\n| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater."}],"actor":{"text":"Whoever artificially recharges groundwater otherwise than by the routes of rubrics 52, 53.1, 53.2, 53.5, 53.6, 53.12 and 64.","evidenceIds":["e1"]},"action":{"text":"Needs an environmental permit (class 2 or 1) for the recharge, except for the excluded cases, notably infiltration of unpolluted rainwater.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Not covered by rubric 54: infiltration of rainwater that has not been in contact with polluting substances (in the saturated or unsaturated zone), infiltration via basins for public water supply, and irrigation.","evidenceIds":["e2"]},{"text":"Recharge by the routes of rubrics 52, 53.1, 53.2, 53.5, 53.6, 53.12 and 64 is not rubric 54; in particular, returning pumped groundwater to the ground is included in subrubric 53.1 (test dewatering and test pumping, same aquifer), 53.2 (dewatering for works or utilities) and 53.5 (dewatering to use or maintain constructions or grounds).","evidenceIds":["e1","e5","e6","e7"]}],"quantities":[{"text":"Less than 2,500 m³ a day: class 2 if wholly in the unsaturated zone or via an above-ground infiltration facility; class 1 if at least partly in the saturated zone (of a phreatic aquifer not via an above-ground facility, or not wholly in a phreatic aquifer).","evidenceIds":["e3"]},{"text":"2,500 m³ a day or more: class 1 for every route.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Whether rainwater has been in contact with polluting substances (for example run-off from a site or a parking area) is a factual question not decided here; rainwater infiltration facilities may also be governed by the regional rainwater rules and urban-planning conditions, which were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16

- inputSha256: `d5388ce3dea99de2fd6791aad7cea33a000e7b70feffa40de52e1864db1f1ff8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16","kind":"exception","title":"Nonhazardous non-inert extractive waste exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."}],"actor":{"text":"Party assessing extractive waste facility obligations","evidenceIds":["e1"]},"action":{"text":"Do not apply the enumerated provisions to nonhazardous non-inert waste.","evidenceIds":["e1"]},"exceptions":[{"text":"Category A waste facility disposal.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26

- inputSha256: `7374cf3121ff12ec9fd84e5ef0c6322215549acd705011bbdf74521a8048fb4b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4336841d9c2ac0be4e21582e (context), flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (cited), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26","kind":"reference","title":"Supplementary basic surface water environmental quality standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3d40c90cd82269f0c755a94","versionStart":"2011-01-21","quote":"De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen."}],"actor":{"text":"Party assessing surface water quality","evidenceIds":["e1"]},"action":{"text":"Apply basic standards in article 2.3.1.1 to waters in sections 2.3.2–2.3.5 when they supplement or strengthen specific standards.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c

- inputSha256: `e450f6bd210baa2b24563d91a59e80bbe4a271640debf3ee95d31b28614d5a2e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (context), flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (cited), flemish-vlarem-ii-1995/p-1e581bf262950539f4b08be0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c","kind":"deadline","title":"Historical initial bathing water classification deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5f6f53b998938b8706f8122","versionStart":"2008-05-15","quote":"De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid."}],"actor":{"text":"Party responsible for initial bathing water classification","evidenceIds":["e1"]},"action":{"text":"Complete initial classification under the subdepartment.","evidenceIds":["e1"]},"timing":[{"text":"By the end of the 2015 bathing season.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-e8b14ca5-8aef-462d-a002-d201a7c49b18

- inputSha256: `e72841703829df4723fc4578dbae0e1b8778442197e1031adbbd7b854a0bac35`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (cited), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8b14ca5-8aef-462d-a002-d201a7c49b18","kind":"prohibition","title":"Garden and park composting feedstock restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b14ca58aef362d6002d201","versionStart":"2009-03-01","quote":"In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard."}],"actor":{"text":"Facility under subheading 2.2.3(a)","evidenceIds":["e1"]},"action":{"text":"Accept only compostable waste from maintenance of gardens and parks.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21

- inputSha256: `34d749c31ac88d736c1f10975cd2ca9a9f063613b939668201ab1a044fdf77d8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (cited), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21","kind":"threshold","title":"Archived fuel tank backfill material requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8d1f4c179641346b27c22a1","versionStart":"2009-03-01","quote":"De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa."}],"actor":{"text":"Party backfilling around a fuel tank in scope of chapter 6.5","evidenceIds":["e1"]},"action":{"text":"Use inert, non-damaging, fuel-permeable backfill and pay particular attention to corrosion for metal tanks.","evidenceIds":["e1"]},"quantities":[{"text":"No more than 15% of dry sample mass passes a sieve with 1.25 mm mesh.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-e8e9ccdb-c348-4429-b339-e048b8d51c20

- inputSha256: `2d108c8ad14d8469ec8ce2d543ce837fb895503af392476c1c5ae37cb34912e0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","kind":"definition","title":"Archived vehicle refinishing coating subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."}],"actor":{"text":"Party classifying installation","evidenceIds":["e1"]},"action":{"text":"Apply the subdepartment to heading 59.3 2° and heading 4.3 installations carrying out the stated vehicle refinishing outside the factory.","evidenceIds":["e1"]},"exceptions":[{"text":"Spraying directly linked to production of new vehicles within the same installation excluded.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-c939918421ef9bebe9b391cb (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 2.12.0.2. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (context by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-e0d4a4c29bd4285d81f5a785 (cited by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-f62dbafeec4797d47ac46d90 (context by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.3. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-vlarem-ii-1995 p-f522ea02bfad44a43dd99d94 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | W | N
2° | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3
2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
```

### flemish-vlarem-ii-1995 p-e50cdda28c7dbd3483c85b83 (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | 1 | W | B | M2
2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
1° | als een nieuwe of extra hoeveelheid water:
a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | 2 | W | N
b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | 1 | W | B | M2
2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | 1 | W | B | M2
Art. Rubriek 57 tot 63. (vanaf 2026-11-03)
57. | Vliegvelden
57.1. | terreinen voor vliegvelden met een start- en landingsbaan: Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “aerodrome”)
1° | van minder dan 800 meter | 2 | G | | | A
2° | van ten minste 800 meter | 1 | G | B | M2 | A
57.2. | terreinen voor opstijg- of landingsplaats voor uitsluitend ultralichte motorluchtvaartuigen (ULM's), zoals gedefinieerd in het koninklijk besluit van 25 mei 1999 tot vaststelling der bijzondere voorwaarden opgelegd voor de toelating tot het luchtverkeer van ULM's | 2 | G
57.3. | terreinen voor opstijg- of landingsplaats voor uitsluitend zweefluchtvaartuigen zonder motor | 3
57.4. | helihavens Voor de toepassing van deze rubriek wordt onder helihavens verstaan terreinen of plaatsen op constructies die niet alleen occasioneel gebruikt worden voor de aankomst, het vertrek en de verplaatsing van helikopters. Als afwisselend of opeenvolgend percelen die, al dan niet aan elkaar grenzend, in elkaars nabijheid zijn gelegen, worden gebruikt, worden die als één terrein beschouwd. Onder het toepassingsgebied van deze rubriek vallen in ieder geval de helihavens die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “helistation”). | 2 | G
58. | Crematoria en andere lijkbezorging
1° crematoria | 1 | G | N
2° Alkalische hydrolyse | 1 | | N
59. | Activiteiten die gebruikmaken van organische oplosmiddelen De in deze rubriek vermelde activiteiten omvatten de reiniging van de procesapparatuur, maar niet de reiniging van de producten, tenzij andersluidende vermeldingen zijn opgenomen.
59.1. | drukken een activiteit waarbij tekst of afbeeldingen worden gereproduceerd door met behulp van een beelddrager inkt op ongeacht welk soort oppervlak aan te brengen. Hieronder vallen ook daarmee samenhangende lak-, coating- en lamineertechnieken.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (context by lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-4336841d9c2ac0be4e21582e (context by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
Polychloorterfenylen (PCT)
BIJLAGE 5.7. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-e3d40c90cd82269f0c755a94 (cited by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
ART. 2.3.1.2. (vanaf 2011-01-21)
De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (context by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (context by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (cited by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (context by lk-e5f6f53b-9989-48b8-b06f-8122b8d51c0c)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (cited by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (context by lk-e8b14ca5-8aef-462d-a002-d201a7c49b18)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

