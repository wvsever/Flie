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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-dc50d988-4eeb-4ec5-a9bc-73165921a779

- inputSha256: `c6525c4f15efa77ee4bbe70010cd938f3aab94f4613349edeb82429066458c57`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (cited), flemish-sewage-plant-discharge-decree-2014/p-3f7766a88ca0688e33c65514 (cited), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (cited), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (cited), flemish-vlarem-ii-1995/p-f5f2a076f03a6212de1d3216 (context), flemish-sewage-plant-discharge-decree-2014/p-70ed37f7c9f4d07c953430c2 (context), flemish-sewage-plant-discharge-decree-2014/p-6d1aed826841380af34bcbc9 (cited), flemish-sewage-plant-discharge-decree-2014/p-fccc1bda8e087f9eb48d1c12 (context), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779","kind":"threshold","title":"Flemish Government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant, art. 2, § 1, first to third subparagraphs (Codex version from 1 January 2019): to judge the discharge of industrial wastewater from a temporary or permanent discharge onto a public sewage treatment plant (RWZI), a thorough evaluation of its connectability is required when, for diluted wastewater (average BOD below 100 mg/l), the permitted daily flow exceeds 200 m³/d or exceeds 2.5 % of the capacity of the plant's biological line (but with a minimum of 20 m³/d), or, for undiluted wastewater, the permitted daily flow exceeds 2.5 % of that capacity (but with a minimum of 20 m³/d) or the load exceeds 15 % of the plant's design BOD load or 5 % of its design COD, suspended-solids, total nitrogen or total phosphorus load","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"§ 1.Voor de beoordeling van de lozing van bedrijfsafvalwater op een RWZI dat afkomstig is van een tijdelijke of permanente lozing, is een grondige evaluatie vereist van de aansluitbaarheid op de RWZI als het bedrijfsafvalwater aan bepaalde criteria voldoet."},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"Voor verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:\n1° Qverg > 200 m3/d;\n2° Qverg >2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d)."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3f7766a88ca0688e33c65514","versionId":"1380029","versionStart":"2019-01-01","quote":"Voor niet-verdund bedrijfsafvalwater is een grondige evaluatie vereist als aan minstens een van de onderstaande criteria voldaan is:\n1° Qverg > 2,5 % van de capaciteit van de biologische straat van de RWZI (maar met een minimum van 20 m3/d);\n2° een vracht van meer dan 15 % van de ontwerp-BZV-vracht van de RWZI;\n3° een vracht van meer dan 5 % van de ontwerp-CZV-vracht van de RWZI;\n4° een vracht van meer dan 5 % van de ontwerp-ZS-vracht van de RWZI;\n5° een stikstofvracht van meer dan 5 % van de ontwerpvracht aan totaal stikstof van de RWZI;\n6° een fosforvracht van meer dan 5 % van de ontwerpvracht aan totaal fosfor van de RWZI."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;\n23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is"},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-30714ca56bbea108fc0ca32f","versionId":"1380029","versionStart":"2019-01-01","quote":"§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:"},{"id":"e8","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;"},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e9b2d9d0210027c2d8f09d24","versionId":"1380028","versionStart":"2019-01-01","quote":"21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec7d9c56113851331edd2d20","versionStart":"2025-04-08","quote":"d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;"},{"id":"e11","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-6d1aed826841380af34bcbc9","versionId":"1237941","versionStart":"2014-04-19","quote":"Een noodaansluiting voor het lozen van bedrijfsafvalwater op een RWZI dat afkomstig is van een noodlozing ten gevolge van een calamiteit, wordt als een bijzondere voorwaarde vergund."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e14","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"}],"actor":{"text":"Not named: the paragraph requires a thorough evaluation without saying who carries it out. The criteria concern an operator discharging industrial wastewater onto a public sewage treatment plant, through the permitted daily flow ('Qverg': the permitted daily flow that the operator may discharge, art. 1, 22°).","evidenceIds":["e1","e4"]},"action":{"text":"A thorough evaluation of the connectability of the discharge to the public sewage treatment plant is required when at least one of the criteria for the type of wastewater is met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Diluted wastewater (average BOD below 100 mg/l, art. 1, 23°): at least one of a permitted daily flow above 200 m³/d, or above 2.5 % of the capacity of the biological line (but with a minimum of 20 m³/d). The capacity of the biological line is the flow per day for which the biological line of the plant is dimensioned, without taking into account the peak factor of 1.714 for the discontinuous supply of domestic wastewater (art. 1, 21°).","evidenceIds":["e2","e4","e5","e9"]},{"text":"Undiluted wastewater: at least one of a permitted daily flow above 2.5 % of the capacity of the biological line (but with a minimum of 20 m³/d); a load of more than 15 % of the design BOD load; more than 5 % of the design COD load; more than 5 % of the design suspended-solids load; a nitrogen load of more than 5 % of the design total-nitrogen load; a phosphorus load of more than 5 % of the design total-phosphorus load.","evidenceIds":["e3"]},{"text":"Other industrial wastewater may in principle be discharged onto a public sewage treatment plant if the operation of the plant or the transport to it is not disturbed (art. 2, § 2).","evidenceIds":["e6"]},{"text":"VLAREM II art. 4.2.2.3.1, 7° makes the criteria of arts. 2 and 3 of this decree the rules for judging a discharge of industrial wastewater onto a sewage treatment plant (wording given by art. 36 of this decree).","evidenceIds":["e7"]},{"text":"Industrial wastewater in this decree is all wastewater that does not come from household activities (art. 1, 13°). That is wider than in VLAREM II, where cooling water and dewatering water are not industrial wastewater. For dewatering water discharged into a public sewer connected to a sewage treatment plant, VLAREM II art. 4.2.9.1, § 3, 3°, d) (version from 8 April 2025) makes the same criteria of arts. 2 and 3 apply, unless the environmental permit states otherwise.","evidenceIds":["e8","e13","e14","e10","e12"]}],"exceptions":[{"text":"An emergency discharge after a calamity is not judged by these criteria but under art. 3: the emergency connection is permitted as a special condition.","evidenceIds":["e11","e1"]}],"quantities":[{"text":"Diluted wastewater: average BOD below 100 mg/l; permitted daily flow above 200 m³/d or above 2.5 % of the biological line capacity (minimum 20 m³/d). Undiluted wastewater: above 2.5 % of the biological line capacity (minimum 20 m³/d), or loads above 15 % (BOD) or 5 % (COD, suspended solids, total nitrogen, total phosphorus) of the design loads.","evidenceIds":["e2","e3","e4"]}],"limitations":["Read in the archived Codex Vlaanderen copy of the decree (flemish-sewage-plant-discharge-decree-2014): art. 2 and art. 1 in their versions from 1 January 2019 and art. 36 in its version from 19 April 2014, all without end date in that copy. The authentic Belgian Official Gazette text was not checked.","The aspects assessed in the thorough evaluation (art. 2, § 1, fourth subparagraph, 1° to 6°: proper operation of the plant, processability, disconnection of diluted or treated wastewater, transport, dangerous substances, specific investment and operating measures) and the further rules of art. 3 (emergency connections) are not stated here. The paragraph does not say who carries out the evaluation or what follows from it.","The VLAREM II discharge conditions that refer to these criteria are in lk-713c7116-fd45-48bb-9d26-45caa4531473.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the thorough-evaluation criteria of art. 2, § 1 of the decree of 21 February 2014 for diluted and undiluted wastewater, with art. 2, § 2 as context. Quotations re-checked against the archived text.","LR7 improvement 2026-12-26: the decree's definition of industrial wastewater, the application to dewatering water, the full definition of the capacity, the separate rule for emergency discharges and a start date were added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e2"],"note":"Atomic successor: art. 2 of the decree of 21 February 2014 (thorough-evaluation criteria) referred to by art. 4.2.2.3.1, 7°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e8","e10","e13","e14"],"note":"Latest start among the quoted parts: the VLAREM II definition of industrial wastewater (art. 1.1.2), used only to compare, is archived in its version from 3 November 2026. Later than strictly necessary: arts. 1 and 2 of the Flemish Government decree of 21 February 2014, which hold the criteria, stand in their versions from 1 January 2019, art. 3 in that from 19 April 2014, and VLAREM II art. 4.2.9.1 in that from 8 April 2025. The version of art. 1.1.2 from 12 December 2026 repeats the definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-5d99b653-7e2e-4689-853a-4a6dd345296f

- inputSha256: `a0e32459b0da98538e937a784e05072f663ca59f802977739fcc3c1bf238c3ba`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (cited), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (cited), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (cited), flemish-lez-amendment-decree-2019-09-06/p-f4ed3d947f606081100234e8 (cited), flemish-lez-amendment-decree-2019-09-06/p-29015e9c2464068b8e20f4fe (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2019-09-06/p-73ecc533f7004dbc81b0469b (context), flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-a6683353b441e3e9125e7149 (context), flemish-lez-amendment-decree-2023-09-22/p-4e617b78d7d23bcba0e9f679 (cited), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d99b653-7e2e-4689-853a-4a6dd345296f","kind":"amendment","title":"Flemish low-emission zones, access list and registration duty in the wording of the government decree of 6 September 2019, historical rule from 1 January 2020 until 26 April 2024 (government decree of 26 February 2016, art. 2 § 1 as amended and art. 4 § 1): T vehicles under 130 kW were always admitted, access under exemptions e) and f) lasted five years, f) also covered vehicles adapted for driving by a person with a disability, and LPG and bio-ethanol vehicles counted as petrol vehicles; registration was mandatory for foreign M, N and T vehicles that met the access conditions, for vehicles under exemptions e), f) and h) that did not meet them, and for T vehicles under 130 kW that did not meet the stage conditions; the decree of 22 September 2023 replaced or changed these parts from 27 April 2024, and the other changes of the 2019 decree are in other records","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;\";"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"vervangen door de zin \"De toegang geldt voor vijf jaar;\";"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.\";"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"de woorden \"of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ\" ingevoegd;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"vanaf 1 januari 2019 fase V"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 5 wordt de zinsnede \"24 uur\" vervangen door de woorden \"de dag\" en worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6, 1°, wordt de zinsnede \"en IV\" vervangen door de zinsnede \", IV en V\";"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6 wordt punt 8° opgeheven."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit."},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f4ed3d947f606081100234e8","versionId":"1387015","versionStart":"2019-11-01","quote":"De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden."},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-ba1a447448efb2f95f1208a1","versionId":"1387013","versionStart":"2019-11-01","quote":"\"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;\";"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 1, 4°, f), worden tussen de woorden \"personen met een handicap\" en de zinsnede \", waarvoor\" de woorden \"of voor het besturen door een persoon met een handicap\" ingevoegd;"},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden"},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden"},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"13° aan paragraaf 6, 1°, wordt de zinsnede \"en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016"},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"2° de voertuigen, vermeld in artikel 2, § 1, eerste lid, 4°, e), f) en h), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 2° en 4°, a), van dit besluit;"},{"id":"e24","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"In afwijking van het eerste lid geldt er geen registratieverplichting voor:"},{"id":"e25","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;"},{"id":"e26","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt."},{"id":"e27","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f4ed3d947f606081100234e8","versionId":"1387015","versionStart":"2019-11-01","quote":"Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie."},{"id":"e28","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e29","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;"},{"id":"e30","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”."},{"id":"e31","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e32","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"}],"actor":{"text":"Holders and users of vehicles that entered a Flemish low-emission zone in this period. The Flemish Government adopted the decree.","evidenceIds":["e1","e13"]},"action":{"text":"From 1 January 2020 until 26 April 2024 the vehicles listed in the conditions had access, and the vehicles listed in art. 4 § 1 had to be registered at the latest the day after they entered the zone.","evidenceIds":["e1","e13","e16","e28","e29","e30","e31","e32"]},"conditions":[{"text":"Category T: vehicles under 130 kW were always admitted (point 4°, j), planned until 31 December 2028). The decree also planned stage V from 1 January 2028 (point 3°, d)); that never applied, because § 1 was replaced before.","evidenceIds":["e4","e2","e28"]},{"text":"Exemptions e) and f): access lasted five years. The limit of one vehicle per special card (e) and the requirement that the vehicle was registered in the plate holder's name before the access conditions were introduced (f) were dropped. Exemption f) also covered vehicles adapted for driving by a person with a disability.","evidenceIds":["e3","e20","e21","e19"]},{"text":"LPG and bio-ethanol vehicles were treated as petrol vehicles.","evidenceIds":["e5"]},{"text":"Registration, art. 4 § 1, was mandatory for: 1° foreign M, N and T vehicles that met the access conditions of art. 2 § 1, first paragraph, 1° to 4°, a); 2° vehicles under exemptions e), f) and h) that did not meet the conditions of 2° and 4°, a); 3° T vehicles under 130 kW that did not meet the stage conditions of 3°, b) to d). On late registration municipalities could impose additional conditions for regularisation.","evidenceIds":["e13","e14","e23","e15","e27"]},{"text":"Not covered by the period of this record. Still in the decree: the use of the Crossroads Bank and the national contact point for an unknown norm (lk-67011b2d-b791-44e3-a830-19af9a184999 and lk-b47bf89e-3148-443d-9649-c3d6d95daf08), the table for T vehicles of 130 kW or more (lk-6d19af6a-fdd0-45d4-8f06-94110d931dc1), correction of the LEZ database at the latest the day after entering (lk-953da155-3e85-4901-aa95-7eae766df984) and the registration deadline and exemptions (lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6). The changes to the definitions of art. 2 § 6 are in lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7.","evidenceIds":["e18","e6","e7","e8","e9","e10","e11","e22","e12"]}],"exceptions":[{"text":"No registration duty under art. 4 § 1 for a vehicle already registered in the LEZ database, provided its number plate has not changed.","evidenceIds":["e24","e25"]},{"text":"No registration duty under art. 4 § 1 for a foreign vehicle whose data can be obtained from the vehicle registers of the countries concerned through the national contact point.","evidenceIds":["e24","e26"]}],"timing":[{"text":"The changes to art. 2 applied from 1 January 2020. The new art. 4 on registration started earlier, on the first day of the month after ten days from publication (1 November 2019 according to the Codex).","evidenceIds":["e17","e13"]},{"text":"Until 26 April 2024: the decree of 22 September 2023 replaced art. 2 § 1 and changed art. 4 § 1, 2° and 3°, from 27 April 2024.","evidenceIds":["e28","e29","e30","e31","e32"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 6 September 2019 (Gazette 3 October 2019, numac 2019014794) (source flemish-lez-amendment-decree-2019-09-06, Codex document 1032307). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","The date 1 November 2019 for the articles other than art. 2 is Codex's version date (passage dates printed by the check), consistent with publication on 3 October 2019 as recorded in docs/legal-sources.md; the Gazette itself was not read.","Art. 2 did not change art. 2 § 1, 2° (the M and N stages of the 2017 wording) or § 1, 3°, a) to c); those stood until the decree of 22 September 2023 (lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3) replaced § 1 from 27 April 2024. The cross-reference to art. 2 § 1, 3°, b) to d) in the new art. 4 § 1, 3° fitted the 2019 text, where 3° had points a) to d); it was kept in 2023 and 2024 and no longer fits since the decree of 28 November 2025 left 3° with points a) and b) (see lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6).","Current rules: access in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3; registration in lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6. The list and stages that the 2019 decree amended are in lk-676dac31-6049-4efc-8015-6664d1c266d2 and lk-bffff4e5-fd40-4d86-8b02-deca459886f3.","Arts. 4 and 5 (LEZ supervisors, immediate collection and consignation, art. 7 of the decree of 26 February 2016) are not claimed here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e17","e1"],"note":"Start of the changes to art. 2, named in the decree itself. The registration duty of art. 4 started earlier, on 1 November 2019 according to the Codex."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e28","e29","e30","e31","e32"],"note":"Exclusive. From 27 April 2024 the decree of 22 September 2023 replaced art. 2 § 1 as a whole and changed the registration groups of art. 4 § 1, 2° and 3°. The other changes of the 2019 decree are in other records."},"verifiedOn":"2026-12-25"}}
```

## lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3

- inputSha256: `0f100c8008b43f7bb1f4ee2a504dedd53bc3b335d4423c6593d4dcd0f669bfe1`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (cited), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-a6683353b441e3e9125e7149 (cited), flemish-lez-amendment-decree-2023-09-22/p-4e617b78d7d23bcba0e9f679 (cited), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-4a459a5e3a5756247c528e22 (cited), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-dfa4006431711e90e86b8cf9 (cited), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3","kind":"amendment","title":"Flemish low-emission zones, wording of the government decree of 22 September 2023 for the regional access list and the municipal conditions, historical rule from 27 April 2024 until 14 December 2025 (government decree of 26 February 2016, art. 2 § 1 and art. 3, as then replaced): art. 2 § 1 held the regional access stages and the always-admitted list, without plug-in hybrids; under art. 3 a municipality could give an individual permit for at most one year, renewable, only to listed vehicle groups, and a day pass for any vehicle on at most twelve days a year; the decree of 28 November 2025 replaced both articles from 15 December 2025, and the other changes of the 2023 decree are in other records","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"4° paragraaf 6 wordt vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"Artikel 3 van hetzelfde besluit wordt vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”."},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Net zoals voor de verkeersbelastingen wordt ervoor gekozen plug-in hybride wagens niet langer vrij te stellen, maar deze voertuigen net als de andere voertuigen te behandelen op basis van hun euronorm."},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Er moet tegemoet gekomen worden aan het arrest van de Raad van State dd. 1 februari 2022 (arrest nr. 252.839)."},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Het is nodig om duidelijkheid te geven over de volgende fasen voor wat betreft de toegang van voertuigen tot de LEZ."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-d91f2a45902e61af10c23c9e","versionId":"1485900","versionStart":"2024-04-27","quote":"13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”."},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"3° onverminderd punt 2° kan aan alle voertuigen op maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden."},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:"},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Anderzijds worden de afwijkingsmogelijkheden voor bussen met een verlaagde instap geschrapt omdat deze afwijking oneigenlijk gebruikt wordt."},{"id":"e18","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e19","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-dfa4006431711e90e86b8cf9","versionId":"1535066","versionStart":"2025-12-15","quote":"Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:"},{"id":"e20","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"a) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de dieselmotor ten minste voldoet aan de volgende normen:\n1) tot en met 31 december 2025: euro 4 of euro IV;"},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"b) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de benzinemotor ten minste voldoet aan de volgende normen:\n1) tot en met 31 december 2034: euro 5 of euro V;"},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"d) voertuigen voor ambulante handel, markten en foren;"}],"actor":{"text":"Municipalities that set conditions for access to their low-emission zone, and holders of vehicles that entered a Flemish zone in this period. The Flemish Government adopted the decree.","evidenceIds":["e1","e6"]},"action":{"text":"From 27 April 2024 until 14 December 2025 regional access followed art. 2 § 1, and municipal permits and day passes followed art. 3, both in the 2023 wording.","evidenceIds":["e1","e2","e6","e8","e9","e18","e19","e20"]},"conditions":[{"text":"Regional access, art. 2 § 1: the stages and the always-admitted list of this period are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. Plug-in hybrids were no longer exempt but judged on their Euro norm, and the derogation for low-floor buses was removed. The motives also name Council of State judgment no. 252.839 of 1 February 2022 and the need for clarity on the next stages.","evidenceIds":["e2","e10","e11","e12","e17"]},{"text":"Individual permit, art. 3, 2°: at most one year, renewable, and only for listed groups. These were, among others, M and N vehicles with a diesel engine of at least Euro 4/IV (stage until 31 December 2025) or a petrol engine of at least Euro 5/V, and vehicles for itinerant trade, markets and fairs. The later stages of this list never applied.","evidenceIds":["e15","e21","e22","e23","e20"]},{"text":"Day pass, art. 3, 3°: any vehicle on at most twelve days a year.","evidenceIds":["e14"]},{"text":"Not covered by the period of this record, because they were not replaced on 15 December 2025: the definition of the day pass (lk-4c774075-b294-4994-bab8-587707aff778), the table for N2 vehicles of at most 2610 kg (lk-107b4a38-d832-41e2-a4c7-c80d687c884e), conditions on late registration (lk-953da155-3e85-4901-aa95-7eae766df984), the definitions of art. 2 § 6 and the wider registration duty of art. 4 § 1, with the date 31 December 2030 for T vehicles under 130 kW (lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6).","evidenceIds":["e13","e3","e4","e5","e16","e7"]}],"timing":[{"text":"In force six months after publication in the Belgian Official Gazette; the preamble of the decree of 26 April 2024 says that the changes took effect on 27 April 2024.","evidenceIds":["e8","e9"]},{"text":"Until 14 December 2025: the decree of 28 November 2025 replaced art. 2 § 1 and art. 3 from 15 December 2025.","evidenceIds":["e18","e19","e20"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Current rules: art. 2 § 1 in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3; art. 3 in lk-ce4f3de3-4ec9-48cb-a5da-c0c0c405d6ac, lk-dd9d7672-e2ae-4964-9063-4a76af3efb58 and lk-4c774075-b294-4994-bab8-587707aff778; the replacing decree in lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223. The decree of 26 April 2024 (lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4) added points to the always-admitted list during this period. No separate record was found for the definitions of art. 2 § 6 in the 2023 wording. The judgment of the Council of State that the decree refers to was not read.","Art. 5 of the decree (municipalities confirm the start of the new conditions under art. 3 § 2 of the LEZ decree of 27 November 2015) was read but not claimed; its effect on a municipal regulation was not verified. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e8","e9"],"note":"Six months after publication; the preamble of the decree of 26 April 2024 gives the date 27 April 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e18","e19","e20"],"note":"Exclusive. The decree of 28 November 2025 replaced art. 2 § 1 and art. 3 from 15 December 2025. The other changes of the 2023 decree continue and are in other records."},"verifiedOn":"2026-12-25"}}
```

## lk-67c68819-9177-47c4-a7f1-f42e255d3157

- inputSha256: `22975d23680ba81bb3622594729e9dde4fc18f8e0af0d4d8c3da0c1142edf9b1`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-8281c20143db477b170b1bb9 (context), flemish-rainwater-decree-2023/p-d4734a86157a8be54a1371b6 (cited), flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (cited), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (context), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (cited), flemish-rainwater-decree-2023/p-39d3675dfb606ce6eb9d117b (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (cited), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67c68819-9177-47c4-a7f1-f42e255d3157","kind":"definition","title":"Flemish rainwater regulation 2023 art. 8 § 2 (version from 2 October 2023): the drained surface counted to size an infiltration facility is the new, relaid or extended paving (except permeable paving with a slope below 2%), for extensions of existing private paving increased by at least twice the extension but never by more than the whole existing paving, plus the roof surface counted under art. 7 § 6; it may be reduced by 30 m² per dwelling connected to a compliant rainwater tank (30 m² if there are no dwellings), and further where a larger tank and use are shown; for a collective facility of a project with new or relaid roads art. 11 sets another surface: the road paving to be connected plus 80 m² per buildable plot","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-d4734a86157a8be54a1371b6","quote":"Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;\n2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.\nBij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.\nOm de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-18a7fac83783015e8050afec","quote":"Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4."},{"id":"e11","sourceId":"flemish-rainwater-decree-2023","passageId":"p-18a7fac83783015e8050afec","quote":"De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing."},{"id":"e12","sourceId":"flemish-rainwater-decree-2023","passageId":"p-18a7fac83783015e8050afec","quote":"Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden."},{"id":"e13","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e14","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e15","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:"}],"actor":{"text":"The permit applicant or builder who must provide an infiltration facility under art. 8 § 1, and the designer sizing it.","evidenceIds":["e1"]},"action":{"text":"Sizes the infiltration facility on the drained surface computed as the sum of the counted paving and roof surfaces.","evidenceIds":["e2","e3"]},"conditions":[{"text":"An infiltration facility is required for the acts of art. 4 unless the cadastral parcels of the property together are smaller than 120 m² (a property of exactly 120 m² is not excepted).","evidenceIds":["e1"]},{"text":"The 30 m² reduction applies only where a new rainwater tank meeting art. 7 is provided or an existing tank is connected under art. 7.","evidenceIds":["e4"]},{"text":"The regulation, and so this calculation, does not apply where the rainwater infiltrates on own land in the unpaved zone without a drainage system other than gutters and downpipes, if that zone is at least a quarter of the drained surface of art. 8 § 2 (art. 4; the full scope is in lk-278071f6-16fb-4e55-9016-5439013ddf0f).","evidenceIds":["e15","e14"]}],"exceptions":[{"text":"Permeable paving with a slope below 2% is not counted (permeable paving with a slope of exactly 2% or more is counted).","evidenceIds":["e2"]},{"text":"A larger reduction is allowed only if the applicant shows, with reasons, a larger tank and greater use than normal.","evidenceIds":["e5"]},{"text":"Projects with new or relaid roads: a collective infiltration facility is mandatory, and its drained surface is the road paving to be connected plus 80 m² per buildable plot in the project or bordering the public domain, not the sum of art. 8 § 2. The obligations on the individual plots under arts. 7, 8 and 9 still apply (art. 11, third paragraph). Other collective facilities are sized on the sum of the surfaces connected to them (art. 11, first paragraph).","evidenceIds":["e10","e11","e12"]},{"text":"On a reasoned request of the permit applicant, the competent permit authority may allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal provisions or local site characteristics justify or require it (art. 12, first paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"In force from 2 October 2023 (art. 22, first paragraph); not applicable to permit applications and notifications filed, or permit-exempt acts started, before that date (art. 21).","evidenceIds":["e7","e9"]},{"text":"On public domain the obligations apply only to permit applications filed from 7 January 2025; that later date does not apply to public domain that forms part of a permit application for subdividing land (art. 22, second paragraph).","evidenceIds":["e8"]}],"quantities":[{"text":"Extension of existing paving outside the public domain: the extension's surface is increased by at least twice that surface, but never by more than the surface of the whole existing paving; the extension therefore counts at least three times unless that ceiling is reached. The ceiling is read here as a limit on the increase, which is how the sentence is built. Examples on that reading: 10 m² added to 100 m² of existing paving counts at least 30 m²; 10 m² added to 15 m² of existing paving counts 25 m².","evidenceIds":["e3"]},{"text":"Roof surfaces (art. 8 § 2, 2°, referring to art. 7 § 6): the sum of the horizontal roof surfaces of the covered constructions newly built, rebuilt or converted, or the horizontal roof surface of the extension; for an extension of an existing roof that surface is increased by at least twice that surface, but never by more than the whole horizontal roof surface of the existing construction built against; the horizontal surface of roof parts with a green roof of at least 50 litres per m² storage capacity is divided by two.","evidenceIds":["e3","e6"]},{"text":"Reduction: 30 m² per connected dwelling, or 30 m² where there are no dwellings.","evidenceIds":["e4"]},{"text":"Collective facility of a road project: connected road paving plus 80 m² per buildable plot (art. 11, third paragraph).","evidenceIds":["e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 7 § 6 is quoted here only for the roof surface that art. 8 § 2, 2°, takes over; the tank volumes of art. 7 §§ 1 to 3, which a tank must meet for the 30 m² reduction, are not stated here.","A calculation aid in Flie would be a convenience for the office and designer; the permit and the designer's calculation govern.","LR5 improvement 2026-12-25: the roof-surface calculation of art. 7 § 6 is now quoted and stated; the quotation for the 30 m² reduction now includes its opening condition; threshold boundaries, worked examples for the extension ceiling and timing from arts. 21 and 22 added.","LR7 improvement 2026-12-26: the separate surface for collective facilities of road projects (art. 11), exceptions on request (art. 12), the exclusion of art. 4 and a start date were added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e8","e7","e9"],"note":"Latest start among the rules the record states: on public domain, where most road projects of Art. 11 lie, the obligations apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph, of the Rainwater Regulation of 10 February 2023), except public domain in applications to subdivide land. On other land Art. 8 applies from 2 October 2023 (Art. 22, first paragraph), so there the date is later than necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18

- inputSha256: `e9c8ee4fbe9caac3540a76e350e42ef16825d234f44d00497937259868cf3fe0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (cited), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-350ba6c96e8c7f9c43be0ff0 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-328ef1266af566ca28702227 (context), flemish-vlarem-ii-1995/p-4ad7574fb2ac926baa9965df (cited), flemish-vlarem-ii-1995/p-33ec1df4e571c584a66080c6 (context), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (cited), flemish-vlarem-ii-1995/p-977d0bb92564b6a656f2c82c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18","kind":"deadline","title":"Historical, all periods passed: VLAREM II art. 5.2.6.10.1 (section 5.2.6, extractive-waste facilities of rubric 2.3.11) gave facilities that were permitted or already operating on 1 May 2008 until 1 May 2012 to comply with the section, those of art. 5.2.6.8.1, § 1 (financial security) until 1 May 2014, and cyanide ponds of art. 5.2.6.7.1, § 4 steps up to 1 May 2018; facilities closed on 1 May 2008 were not covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73e99e509109228d03df1c06","versionStart":"2008-08-25","quote":"ART. 5.2.6.10.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ad7574fb2ac926baa9965df","versionStart":"2019-01-01","quote":"§ 4. Bij een bekken waarin cyanide aanwezig is, verzekert de exploitant dat de concentratie van in zwak zuur scheidbaar cyanide in het bekken met behulp van de best beschikbare technieken wordt beperkt tot het laagst mogelijke niveau en, in elk geval, bij voorzieningen waaraan al een vergunning is verleend of die al in bedrijf zijn vóór de inwerkingtreding van deze afdeling dat de concentratie van in zwak zuur scheidbaar cyanide op het punt van lozing van de tailings uit de verwerkende inrichting in het bekken in elk geval niet meer bedragen dan 50 ppm vanaf de inwerkingtreding van deze afdeling, 25 ppm vanaf 1 mei 2013, 10 ppm vanaf 1 mei 2018 en 10 ppm bij voorzieningen waaraan een vergunning is verleend na de inwerkingtreding van deze afdeling."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06bc6914fb616f546c4d46ce","versionStart":"2008-08-25","quote":"§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :"}],"actor":{"text":"Operator of a waste facility of section 5.2.6 (rubric 2.3.11) that was permitted or already operating on 1 May 2008 and was not closed on that date.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Had to comply with the provisions of section 5.2.6 within the transition period for its group. All periods have ended, so the section now applies in full to these facilities, apart from the exceptions.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Section 5.2.6 applies to the installations of rubric 2.3.11 of the classification list (art. 5.2.6.0.1, § 1).","evidenceIds":["e5"]}],"exceptions":[{"text":"§ 1 does not apply to waste facilities that were closed on 1 May 2008 (art. 5.2.6.10.1, § 2).","evidenceIds":["e3"]},{"text":"Art. 5.2.6.2.1, art. 5.2.6.3.2, §§ 2, 3 and 4, art. 5.2.6.6.1, § 1, and art. '5.2.6.8', §§ 1, 3 and 4 (so printed) do not apply to waste facilities that stopped accepting waste before 1 May 2006 or that complete the closure procedures in line with the applicable Community or national law or with programmes approved by OVAM, and that are effectively closed by 31 December 2010 (art. 5.2.6.10.1, § 3).","evidenceIds":["e4"]},{"text":"The financial-security rule (art. 5.2.6.8.1) and the cyanide rule (art. 5.2.6.7.1, § 4), on which the two later periods rest, do not apply to inert waste or to waste from the extraction, treatment and storage of peat, unless it is deposited in a category A facility (art. 5.2.6.0.1, § 2).","evidenceIds":["e6"]}],"timing":[{"text":"General period: until 1 May 2012 at the latest.","evidenceIds":["e1"]},{"text":"Facilities of art. 5.2.6.8.1, § 1, which requires financial security before waste is heaped up or deposited: until 1 May 2014 at the latest.","evidenceIds":["e1","e8"]},{"text":"Cyanide ponds of art. 5.2.6.7.1, § 4, permitted or operating before the section entered into force: at the point of discharge into the pond at most 50 ppm weak acid dissociable cyanide from the entry into force, 25 ppm from 1 May 2013 and 10 ppm from 1 May 2018.","evidenceIds":["e1","e7"]},{"text":"Article version from 25 August 2008.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical transition, not a new or future deadline. That the periods have ended does not end section 5.2.6 itself.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), arts. 5.2.6.0.1 and 5.2.6.10.1 in their versions from 25 August 2008; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read. § 3 refers to 'artikel 5.2.6.8' without a fourth number; which article is meant is not stated in the text. Art. 5.2.6.7.1 is archived in its version from 1 January 2019; whether § 4 read the same in 2008 was not checked. Rubric 2.3.11 is archived only in the version from 3 November 2026 (passage p-f37a045ffd60f80f30ffa8c5): it covers collecting or depositing extractive waste for longer than set periods and excepts, among others, unpolluted soil and waste that does not come directly from extraction. What it said in 2008 is not archived.","The exceptions of §§ 2 and 3 are also recorded in lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19 and lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a.","LR5 improvement 2026-12-25: article named; the rubric 2.3.11 scope, the exclusion of facilities closed on 1 May 2008 (§ 2) and the partial exemption of § 3 added; the actor no longer includes facilities closed on 1 May 2008."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-08-25","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.6.10.1. The reference date in the text, 1 May 2008, is earlier than this version."},"applicationUntil":{"status":"KNOWN","value":"2018-05-01","evidenceIds":["e1","e7"],"note":"Exclusive end, derived from the text: the last step, for existing cyanide ponds, took effect on 1 May 2018. The periods for the other groups ended on 1 May 2012 and 1 May 2014. The article itself is still printed without an end date."},"verifiedOn":"2026-12-25"}}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec103

- inputSha256: `ce4032db6c03f9545bf4c7f905838aba269f01e332a4a5ad1aa973a9d80f37bf`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (cited), eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context), eu-reach-regulation-1907-2006/p-ad8ba1eba00e2390191ca54a (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec103","kind":"obligation","title":"REACH Annex XVII Appendix 7, point 4: asbestos-containing articles offered unpackaged carry the asbestos labelling on a firmly fixed label, a firmly attached tag or a direct print, or in an accompanying notice where none of these can reasonably be used","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig op het asbest bevattende voorwerp aangebracht etiket,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig aan het voorwerp bevestigde label, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een rechtstreekse opdruk op het voorwerp,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-539a17e2a2a472051f5a97a5","quote":"De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"The supplier of an asbestos-containing article that is offered unpackaged, in the exceptional cases where entry 6 allows it to be placed on the market.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Give the labelling of point 3.1 on a label firmly fixed to the article, on a tag firmly attached to it, or as a direct print on the article.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Supply must be allowed in the first place: entry 6 prohibits making, placing on the market and using asbestos fibres and articles to which they were intentionally added, and allows its exceptions only if the supplier labels the articles under Appendix 7 before placing them on the market.","evidenceIds":["e8","e9"]},{"text":"Content of the labelling (point 3.1): the symbol and the hazard indications of the appendix, and the safety instructions that apply to the article.","evidenceIds":["e6","e7"]},{"text":"The labelling is in the official language or languages of the Member State where the article is placed on the market (point 7).","evidenceIds":["e11"]}],"exceptions":[{"text":"If these three methods cannot reasonably be used, for example because the article is small or unsuitable by nature or because of technical difficulties, a notice with the particulars of point 3.1 is used instead.","evidenceIds":["e5"]},{"text":"Articles taken out of plastic or similar packaging and placed on the market separately and unpackaged: a notice with the particulars of point 3.1 goes with every unit supplied, whatever its size (point 3.3).","evidenceIds":["e10"]},{"text":"Point 2(b): if an article has asbestos-based parts, a label on those parts is enough. No label is required if the small size or unsuitable packaging makes it impossible to put a label on the part (see also lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa). How this relates to the notice of point 4 is not stated in the text.","evidenceIds":["e12"]}],"timing":[{"text":"Read in the archived consolidation of 22 June 2026, which prints the rule without an end date.","evidenceIds":["e15","e1"]}],"limitations":["Archived Dutch consolidation of REACH of 22 June 2026. The amending regulations themselves and changes after that date were not read. The English wording is a translation.","Labelling never makes the supply, use or reuse of asbestos lawful, and this record is not an asbestos-removal or worker-protection rule. Belgian measures under entry 6, point 2, and Belgian asbestos and waste rules were not read.","The safety texts of points 1, 5 and 6 of the appendix and the full exceptions of entry 6 are not repeated.","LR7 improvement 2026-12-25: the exception of point 2(b) and a proven start date are added.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-14","evidenceIds":["e13","e8","e14"],"note":"Latest start among the parts: the present wording of entry 6, point 1, whose second paragraph calls the earlier wording the version that applied until 13 July 2016; this is the first day after it. Annex XVII, with Appendix 7, applies since 1 June 2009 (REACH Art. 141(4)); the consolidation shows no later marker at Appendix 7, points 1 to 7, and marks entry 6, point 3, as text of Regulation (EC) No 552/2009. The labelling rule itself is therefore older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived consolidation of 22 June 2026 shows no end date for Appendix 7, point 4; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69

- inputSha256: `38264db7c3bcda3f12ac0a9c98feebddaa410a22c262ee194993388fb4d8ef4b`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(a), ended on 23 October 2026: derogation under which PFAS firefighting foam in portable extinguishers could be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"waarvoor een beperking geldt op grond van vermelding 68;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Lid 1 is niet van toepassing op:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Anyone who placed PFAS in firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"Could, by derogation from paragraph 1 and until 23 October 2026 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covered placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]},{"text":"Paragraph 5 derogated only from paragraph 1 of entry 82. Paragraph 1 does not cover PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021, C9-C14 PFCAs restricted under entry 68, and PFHxA with its salts and related substances for uses restricted under entry 79 (paragraph 2). For those substances the other rules decide, so this derogation is no permission for foam that contains them.","evidenceIds":["e1","e10","e7","e8","e9"]}],"timing":[{"text":"Until 23 October 2026 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ended on 23 October 2026. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","Alcohol-resistant foam has a longer term in point (b): lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e. \"Alcohol-resistant\" is not defined in the archived paragraph 11.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","LR7 improvement 2026-12-25: the limit of the derogation (paragraph 2) and a start date \"at the latest\" are added.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(a) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e11","e1","e2"],"note":"Paragraph 5 stood in entry 82 in this wording at the latest on the date of the archived EUR-Lex consolidation, 22 June 2026. It was introduced by Regulation (EU) 2025/1988, published on 3 October 2025, whose start clause is not archived, so it very probably applied earlier. The date says nothing about the effect of the derogation before the ban of paragraph 1 starts (see limitations)."},"applicationUntil":{"status":"KNOWN","value":"2026-10-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 October 2026 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e

- inputSha256: `be7121ab444d733ff0817eb5bf226073d156947a0f2f4600fa779e7aeee9517c`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(b): until 23 April 2027 inclusive, PFAS alcohol-resistant firefighting foam in portable extinguishers may be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"waarvoor een beperking geldt op grond van vermelding 68;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Lid 1 is niet van toepassing op:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Anyone who places PFAS in alcohol-resistant firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from paragraph 1 and until 23 April 2027 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in alcohol-resistant firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covers placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]},{"text":"Paragraph 5 derogates only from paragraph 1 of entry 82. Paragraph 1 does not cover PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021, C9-C14 PFCAs restricted under entry 68, and PFHxA with its salts and related substances for uses restricted under entry 79 (paragraph 2). For those substances the other rules decide, so this derogation is no permission for foam that contains them.","evidenceIds":["e1","e10","e7","e8","e9"]}],"timing":[{"text":"Until 23 April 2027 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ends on 23 April 2027. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","\"Alcohol-resistant\" is not defined in the archived paragraph 11. For other foam in portable extinguishers the term in point (a) ended on 23 October 2026: lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","LR7 improvement 2026-12-25: the limit of the derogation (paragraph 2) and a start date \"at the latest\" are added.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(b) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e11","e1","e2"],"note":"Paragraph 5 stood in entry 82 in this wording at the latest on the date of the archived EUR-Lex consolidation, 22 June 2026. It was introduced by Regulation (EU) 2025/1988, published on 3 October 2025, whose start clause is not archived, so it very probably applied earlier. The date says nothing about the effect of the derogation before the ban of paragraph 1 starts (see limitations)."},"applicationUntil":{"status":"KNOWN","value":"2027-04-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 April 2027 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297

- inputSha256: `d0e3a704fd46f40e001c622cd310459bb090f47f360f69d531bd6e5d6be1f686`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297","kind":"prohibition","title":"Regulation (EC) No 561/2006, Article 10(1): a transport undertaking may not pay drivers according to distance travelled, speed of delivery or amount of goods carried, not even as a bonus or wage supplement, if such payment is of a kind that endangers road safety or encourages infringements of the Regulation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e16","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e17","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"Ondernemers van goederenvervoer over de weg uit een Partij mogen bestuurders die zij in dienst hebben of die hun ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze afdeling aan te moedigen."},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"May not pay drivers according to the distance travelled, the speed of delivery and/or the amount of goods carried, not even in the form of bonuses or wage supplements, if such payments are of a kind that endangers road safety and/or encourages infringements of the Regulation.","evidenceIds":["e1"]},"conditions":[{"text":"The payment depends on distance, delivery speed or amount of goods and is also of a kind that endangers road safety or encourages infringements of the Regulation. The text does not prohibit such pay if neither effect is present.","evidenceIds":["e1"]},{"text":"The drivers are employed by the undertaking or put at its disposal.","evidenceIds":["e1"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(1), contains the same prohibition for road haulage operators of a Party, with infringements of that Section in place of infringements of the Regulation.","evidenceIds":["e15","e16","e17"]}],"timing":[{"text":"The Regulation entered into force on 11 April 2007 (Article 29). Article 10(1) is marked as text of amending Regulation (EU) 2020/1054. It applied in this wording at the latest on 31 December 2024, the date of the archived consolidation; the exact start is not in the archived text.","evidenceIds":["e18","e19"]},{"text":"For goods vehicles above 2.5 tonnes in international transport or cabotage: from 1 July 2026.","evidenceIds":["e4"]}],"limitations":["UNKNOWN: which pay schemes endanger road safety or encourage infringements. The Regulation gives no test, threshold or example, and no case law or official guidance was read. Belgian pay rules and sector agreements are separate and were not checked for this record.","Article 10(1) is marked in the consolidation as text of Regulation (EU) 2020/1054 (Official Journal L 249 of 31 July 2020). That regulation is not archived, so the first day of this wording is UNKNOWN; the consolidation shows only that it applied by 31 December 2024.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","The liability of the undertaking for infringements by its drivers (Article 10(3)) is a separate rule, recorded in lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1.","LR7 improvement 2026-12-25: a proven start date is recorded; the prohibition itself does not change.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e19","e1"],"note":"Latest start among the parts: Art. 2(1)(a bis) adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For other transport within the Regulation the prohibition applied earlier: Art. 10(1) is in the consolidation of 31 December 2024 in this wording. It is marked as text of Regulation (EU) 2020/1054, whose start clause is not archived. The EU-UK agreement is quoted from its consolidation of 4 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a8c8df04-c544-4536-b622-fb73530bb751

- inputSha256: `f977ebe3b19e03d624296448a42caca45e94fb03986d577f7db231a9831f51b3`
- dependencyDigests: `{"lk-086af440-e408-4a13-8f52-ca988674ed96": "40c31bbc73c88cf7094d7ddaf3855a1c3bcdafd9bfe0876a58dc2bcbb235b8bc", "lk-a5850cbb-ad45-44a6-af90-f556432e671d": "a1ad27aa44bb00638c3f181bc1092817ebb1c116fec2b33609b10460da2f6765"}`
- passages: flemish-vlarem-ii-1995/p-3de926d61478449a41b51358 (context), flemish-vlarem-ii-1995/p-86f05fd85bb4b4746c75ab22 (cited), flemish-vlarem-ii-1995/p-fb8d26f088b3266f9cf00d1b (cited), flemish-vlarem-ii-1995/p-9754b1bf44fd01587c929551 (cited), flemish-vlarem-ii-1995/p-2acf5a1fd124bf2b1d43b329 (cited), flemish-vlarem-ii-1995/p-27d9c78135abda8c71f50e86 (cited), flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (context), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (cited), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (cited), flemish-vlarem-ii-1995/p-03ac897c5555cebbd8f9c2c2 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-642a4a98d289d9215498b0fa (context), flemish-vlarem-ii-1995/p-5a4d8e12a56114b773aeb567 (cited), flemish-vlarem-ii-1995/p-c62cb2d4d53722322bac7b4d (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9d6ec49501613d70f7803e6a (context), flemish-vlarem-ii-1995/p-e8ce2e1eb0d0e72cd9d78dae (cited), flemish-vlarem-ii-1995/p-d52185ed5ee9042aaeb28a65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8c8df04-c544-4536-b622-fb73530bb751","kind":"threshold","title":"Required bund capacity for stores of dangerous liquids of rubric 17 (VLAREM II art. 5.17.4.3.7; for existing tanks and tanks first classified on 1 June 2015 the transitional rules of arts. 5.17.4.3.19 and 5.17.4.3.20 apply): inside a water catchment area or protection zone, the bund holds the total capacity of all tanks or containers in it; outside, for fixed tanks, the largest of the largest tank plus 25% of the others or half the total for group 1, GHS01 or acutely toxic category 1-2 liquids, the total for group 1 liquids in above-ground rooms and cellars, and the largest tank for other dangerous liquids (double-walled tanks with permanent leak detection not counted); outside protected zones, for portable containers, at least 10% of the total for group 2 and 3 liquids and 25% for group 1 liquids (10% with a fire-extinguishing installation agreed with the fire service), and in every case at least the largest container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86f05fd85bb4b4746c75ab22","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb8d26f088b3266f9cf00d1b","versionStart":"2015-06-01","quote":"§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"(dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"a) het waterinhoudsvermogen van de grootste houder, vermeerderd met 25 % van het totale waterinhoudsvermogen van de andere in de inkuiping geplaatste houders;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"b) de helft van het totale waterinhoudsvermogen van de erin geplaatste houders;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"2° voor de opslag van gevaarlijke vloeistoffen van groep 1 in bovengrondse lokalen en kelders: het totale waterinhoudsvermogen van alle erin geplaatste houders;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"3° voor de opslag van de overige gevaarlijke vloeistoffen: het waterinhoudsvermogen van de grootste houder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"Bij opslag binnen één inkuiping van diverse producten, die worden gekenmerkt door verschillende gevarenpictogrammen, worden de strengste voorschriften nageleefd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 2 en groep 3, in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"§4. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten moet de capaciteit van de inkuiping 25 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten bedragen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"De capaciteit mag tot 10% worden teruggebracht indien, in overleg met de bevoegde brandweer, een aangepaste brandblusinstallatie is aangebracht."},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"1° voor de opslag van gevaarlijke vloeistoffen van groep 1,ontploffingsgevaarlijke vloeistoffen gekenmerkt door gevarenpictogram GHS01 of acuut toxische vloeistoffen van gevarencategorie 1 en 2, de grootste van de volgende waarden:"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-547f0786e1f04932729c69b5","versionStart":"2026-12-06","quote":"§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"5.17.4.3.7 en 5.17.4.3.8."},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8ce2e1eb0d0e72cd9d78dae","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e32","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8ce2e1eb0d0e72cd9d78dae","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e33","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8ce2e1eb0d0e72cd9d78dae","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;"},{"id":"e34","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8ce2e1eb0d0e72cd9d78dae","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en"},{"id":"e35","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e36","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;"},{"id":"e37","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en"}],"actor":{"text":"The operator of a store of dangerous liquids in fixed tanks or portable containers with a bund (subsection 5.17.4.3).","evidenceIds":["e1","e2"]},"action":{"text":"Provides a bund with at least the minimum capacity for the location, the liquid group and the type of container.","evidenceIds":["e2","e4","e9","e11"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1). Whether a given store is classified under rubric 17 (and not, for example, under rubric 6.4 for liquid fuels without GHS02) depends on its classification, which this record does not determine.","evidenceIds":["e15"]},{"text":"Inside a water catchment area or protection zone: total capacity of all tanks or containers in the bund.","evidenceIds":["e2"]},{"text":"Outside, fixed tanks, group 1, GHS01 or acutely toxic (category 1-2) liquids: the larger of the largest tank plus 25% of the others, or half the total; group 1 liquids in above-ground rooms and cellars: the total; other dangerous liquids: the largest tank.","evidenceIds":["e14","e4","e5","e6","e7","e13"]},{"text":"With different hazard pictograms in one bund, the strictest rule applies.","evidenceIds":["e8"]},{"text":"Outside protected zones, portable containers: group 2 and 3 liquids at least 10% of the total; group 1 liquids 25%; always at least the largest container.","evidenceIds":["e9","e10","e11"]},{"text":"Liquid groups (art. 1.1.2): group 1 is flammable liquids of CLP hazard categories 1, 2 and 3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02, and liquid fuels and petroleum products marked with GHS02, both with a flash point of 55 °C or more; group 3 is other liquids with at least one hazard pictogram. All hazard pictograms of a product count, but for liquid fuels only GHS02 counts (art. 5.17.4.1.2 § 1).","evidenceIds":["e31","e13","e34","e37","e32","e35","e33","e36","e30"]}],"exceptions":[{"text":"Double-walled tanks with a permanent leak-detection system are not counted for fixed-tank bunds outside protected zones.","evidenceIds":["e3"]},{"text":"For group 1 liquids in portable containers the 25% may be reduced to 10% with a suitable fire-extinguishing installation agreed with the competent fire service.","evidenceIds":["e12"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading and unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the rules (art. 5.17.4.1.2 § 2, first subparagraph). This exclusion does not cover stores in ports, along quays or in railway yards that are intended for regular short-term storage of such dangerous products: they are subject to the rules (second subparagraph).","evidenceIds":["e16","e29"]},{"text":"Existing tanks (art. 5.17.4.3.19, version from 6 December 2026; the definition of existing tanks in § 1 for group 1 and 2 liquids and § 2 for group 3 liquids is stated in lk-086af440-e408-4a13-8f52-ca988674ed96): under § 5 existing tanks had to comply with the chapter by dates between 1 August 1999 and 1 January 2006, except, among others, for the construction and the liquid-tightness of the bund of tank parks; whether bund capacity falls under that exception is not stated. By way of derogation from § 5, existing tanks that are not part of a tank park had to meet arts. 5.17.3.6, 5.17.3.7 and 5.17.3.8 as applicable before 1 June 2015 by 1 January 2003 (§ 7); that former wording is not archived and is unknown here. A replacement tank meets all rules of the chapter except the separation distances (§ 6).","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Above-ground tanks of dangerous substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date (art. 5.17.4.3.20, version from 23 February 2017; stated in lk-a5850cbb-ad45-44a6-af90-f556432e671d): the section's provisions on, among others, the bund do not apply (§ 1), but those that are not part of a tank park had to meet art. 5.17.4.3.7 by 1 June 2020, unless the environmental permit says otherwise (§ 4); a replacement tank meets all rules of the chapter except the distance and prohibition rules and separation distances (§ 2). Tanks permitted on 1 June 2015 under rubric 17.2 or 17.3 as it then applied get the same transitional rules for the stricter conditions (§ 7, first subparagraph), and those that are not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as applicable before 1 June 2015 (§ 7, second subparagraph).","evidenceIds":["e22","e23","e24","e28","e25"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e1"]},{"text":"Art. 3.2.3.3 (version from 5 September 2016): save for derogations in the provisions concerned, where current conditions are less strict than the decree's rules adapting to the CLP Regulation, existing storage of dangerous products meets the stricter rules from 1 June 2016, but art. 5.17.4.3.7 among others applies only from 1 June 2018.","evidenceIds":["e26","e27"]}],"quantities":[{"text":"100% in protected zones; 25%/50%/100%/largest tank for fixed tanks by group; 10% (group 2-3) or 25% (group 1, reducible to 10%) for portable containers, never below the largest container.","evidenceIds":["e2","e4","e5","e6","e7","e9","e11","e12"]}],"limitations":["Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995). Assigned passages p-27d9c78135abda8c71f50e86, p-2acf5a1fd124bf2b1d43b329, p-86f05fd85bb4b4746c75ab22; context passages p-9754b1bf44fd01587c929551, p-e8ce2e1eb0d0e72cd9d78dae, p-fb8d26f088b3266f9cf00d1b.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.3.7 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read. Art. 1.1.2 is the one cited article with later versions: see the limitation on the liquid groups.","Parallel rule for rubric 6.4 liquid fuels: lk-318f3654-b53f-4e72-a4b7-08db1be633d3 (P1-077, art. 5.6.1.3.7), which differs (largest tank for fixed tanks; 10% for mobile containers; a raised edge for viscous products); not a duplicate.","Art. 5.17.4.3.7 §§ 1-2 are context passages (p-fb8d26f088b3266f9cf00d1b, p-9754b1bf44fd01587c929551). Whether this article (in subsection 5.17.4.3, above-ground tanks) also governs drums and IBCs on a construction site depends on the classification of the store and was not determined.","The liquid groups come from the definitions of art. 1.1.2 (passage p-7fe55cd0474f3b2d6fe48c65 of the version from 12 December 2026, flemish-vlarem-ii-art-1-1-2-2026-12-12): group 1 is flammable liquids of CLP hazard categories 1-3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02 and liquid fuels and petroleum products marked with GHS02, in both cases with a flash point of 55 °C or more (diesel and heating oil normally, but the classification follows the product's label and safety data sheet); group 3 is other liquids with at least one hazard pictogram. The follow-up of 10 December 2026 compared the saved versions of art. 1.1.2 for 11 December 2026 only and from 12 December 2026 word for word with the version from 3 November 2026: they change only the air-quality definitions (chapter 2.5), the fugitive VOC definitions (section 4.4.6) and a typo, and leave the liquid-group and gas definitions unchanged.","Example, to be verified before use: four 200 l drums of a group 2 or 3 liquid outside a protection zone need a bund of at least 200 l (10% of 800 l is less than the largest drum).","For Flie: a depot or site fuel store could show the computed minimum bund capacity as advice from the volumes the office enters; Flie must not state that a bund complies and must show 'unknown' where the zone or group is not entered.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-25: added the rubric 17 scope (art. 5.17.4.1.1), the transport-storage exclusion (art. 5.17.4.1.2 § 2), the transitional rules for existing tanks (art. 5.17.4.3.19 §§ 1, 5, 6 and 7) and for tanks first classified on 1 June 2015 (art. 5.17.4.3.20 §§ 1, 2, 4 and 7), and the 1 June 2018 application date of art. 3.2.3.3, with DEPENDS_ON links to lk-086af440 and lk-a5850cbb. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.17.4.3.7 only as '01/06/2015 - ...', art. 5.17.4.3.19 as '06/12/2026 - ...', art. 5.17.4.3.20 as '23/02/2017 - ...' and art. 3.2.3.3 as '05/09/2016 - ...', with the same wording. Whether a particular depot or site tank is an existing tank, a tank first classified on 1 June 2015 or a new or replacement tank depends on its permit and history, which Flie does not know; the capacities stated here apply without these transitional rules to new tanks and replacement tanks; for existing tanks and tanks first classified on 1 June 2015 the exceptions above decide.","LR7 improvement 2026-12-26: the counter-exception for stores in ports, along quays and in railway yards, the liquid groups and a start date were added.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; the version from 3 November 2026 is quoted too, with the same words for the liquid groups."],"relationships":[{"type":"DEPENDS_ON","target":"lk-086af440-e408-4a13-8f52-ca988674ed96","evidenceIds":["e17","e21"],"note":"Whether the bund capacities apply to an existing tank depends on the existing-tank definition and transitional rules of art. 5.17.4.3.19 stated in that record."},{"type":"DEPENDS_ON","target":"lk-a5850cbb-ad45-44a6-af90-f556432e671d","evidenceIds":["e22","e24"],"note":"For tanks first classified in rubric 17.2 or 17.3 on 1 June 2015, the application of art. 5.17.4.3.7 follows the transitional rules of art. 5.17.4.3.20 stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e17","e18","e1","e15","e31","e22","e26"],"note":"Latest start among the parts the record states: art. 5.17.4.3.19 of VLAREM II (existing tanks) is archived in its version from 6 December 2026. Later than strictly necessary: art. 5.17.4.3.7, which holds the capacities, stands in its version from 1 June 2015, art. 5.17.4.3.20 in that from 23 February 2017, and the liquid groups of art. 1.1.2 are archived with the same words from 3 November 2026. For existing storage art. 5.17.4.3.7 applied only from 1 June 2018 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f

- inputSha256: `8d0cf97d049c84f9fa186b6e687e53764f8b265da1b130e0ba2e02b5447c87ef`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (cited), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a948a532dd75c9691d9488ba (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (cited), flemish-vlarel-2010/p-482fa78652b49843b57c8df2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-environment-amendment-decree-2016-03-18/p-273fe3dfb2a358c06abddf02 (context), flemish-environment-amendment-decree-2016-03-18/p-602912bee6da37721e2e4b51 (cited), flemish-environment-amendment-decree-2016-03-18/p-cfd31091414cd62585632fdd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f","kind":"obligation","title":"VLAREL art. 41, §§ 1-2, applicable until 31 December 2026 (repealed from 1 January 2027): a recognised environmental coordinator (art. 6, 3°, a)) follows continuing training in environmental science, including environmental technology and law, and in the tasks under the decree on environmental policy, at least thirty hours per calendar year; seminars, study days and the like count only if their content concerns environmental issues in general; the hours of the supplementary course of annex 2 followed that year are credited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-04860d613f02cc62d8c15e96","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ebd2c53ff3e35551fd2835fa","versionStart":"2027-01-01","quote":"wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-55aeb75fec277ebf43872f2b","versionStart":"2027-01-01","quote":"ART. 41. (vanaf 2027-01-01)\n..."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-aa74449171bcb7b198ee4ed7","versionStart":"2026-11-03","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar"},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e17","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e18","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-602912bee6da37721e2e4b51","versionStart":"2016-09-05","quote":"Aan artikel 41 van hetzelfde besluit wordt een paragraaf 3 toegevoegd, die luidt als volgt :"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e10"]},"action":{"text":"Follows continuing training in environmental science, including environmental technology and law, and in the tasks under the decree on environmental policy, through courses, seminars, study days and the like, at least thirty hours per calendar year.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Seminars, study days and the like count only if the content of the training concerns environmental issues in general.","evidenceIds":["e2"]}],"exceptions":[{"text":"The coordinator is exempt from the training in a calendar year for the number of hours it follows the supplementary course of annex 2 in that same year.","evidenceIds":["e4"]}],"timing":[{"text":"The quoted art. 41 version is dated from 5 September 2016 to 31 December 2026. On 5 September 2016 a third paragraph was added; the text read for that date does not say that §§ 1 and 2 changed.","evidenceIds":["e1","e18"]},{"text":"Art. 41 is repealed from 1 January 2027, together with the recognition category of art. 6, 3°.","evidenceIds":["e11","e12","e13","e14"]},{"text":"VLAREM II art. 4.1.9.2.2, § 4 requires at least thirty hours of continuing training per calendar year of every environmental coordinator from 3 November 2026, recognised or not, and has no end date in the archived text.","evidenceIds":["e15"]},{"text":"A person recognised by the Flemish minister on an application filed before 1 January 2027 may, by derogation from the degree and experience conditions of VLAREM II art. 4.1.9.2.2, §§ 2 and 3, be or stay appointed as environmental coordinator at the level and for the installations for which that was possible before, and for similar ones.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"At least thirty hours per calendar year.","evidenceIds":["e3"]}],"limitations":["The conflict-of-interest bar of art. 41, § 3 is in the separate proposition lk-c25a0221-8219-47d1-a83f-4a8a194fa779.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Art. 6, 3°, a) is quoted from the version from 11 to 31 December 2026; the version from 1 January to 10 December 2026 has the same wording. Annex 2 (content of the supplementary course) was not read.","Art. 6, 3°, a) still refers to VLAREM II art. 4.1.9.1.2, § 2, 2°, d), although section 4.1.9 of VLAREM II was replaced from 3 November 2026 (art. 15 of the decree of 1 October 2026). Until 1 January 2027 the new art. 4.1.9.2.2, §§ 2 and 3 requires VLAREL recognition for a coordinator who is not the operator's employee and is appointed for two or more installations that do not form one environmental technical unit (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Only the recognition ends. The duty of certain operators to appoint an environmental coordinator stays: art. 3.2.1 of the decree of 5 April 1995 (version from 3 November 2026, lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b) and VLAREM II art. 4.1.9.2.1 (lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a).","The training duty of VLAREM II art. 4.1.9.2.2, § 4 is stated in lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a.","The rule binds the recognised coordinator, not the company that hires it. Flie may record the name, recognition number and documents the company enters as the company's own unvalidated entry, but must not mark a coordinator as recognised, compliant or suitable on that basis.","Split on 23 December 2026 from lk-d504a903-dbd9-4052-98d0-78575e0a1e94, which joined the training duty of §§ 1-2 and the prohibition of § 3.","LR7 improvement 2026-12-24: the end date and repeal are recorded with the amending articles, the parallel duty in VLAREM II and the transitional rule for recognised persons are quoted, and the start date is corrected: 5 September 2016 is the start of the article version, not shown to be the first start of §§ 1-2; it is the latest day by which they are proven.","LR7 improvement 2026-12-25: the start of the article version is recorded as the latest day by which §§ 1-2 applied.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor (art. 41, §§ 1-2, training duty) of the compound original, from the same archived text."}],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex version of art. 41 of VLAREL, which holds the duty, the number of hours and the exemption, so §§ 1 and 2 applied in this wording at the latest on this day. The version starts then because § 3 was added; §§ 1 and 2 may be older. Art. 6 is quoted from a later version, but art. 41 itself names the category of art. 6, 3°, a)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13"],"note":"Exclusive end: art. 56 of the decree of 1 October 2026, in force on 1 January 2027 under its art. 75."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12"],"note":"Art. 56 of the decree of 1 October 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-f80622b4-a288-4de8-9d82-02193918dd5d

- inputSha256: `116bb99a2dcc60664c7136f59c68565b83fe4fd43d94b8c8bba98357a040c6ec`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c1dd714caafd0ba0040a022b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (context), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f80622b4-a288-4de8-9d82-02193918dd5d","kind":"threshold","title":"VLAREM II annex 1 (classification list), rubric 3.4 (version from 3 November 2026): discharging industrial wastewater (not cooling water or dewatering water) other than by the ways of rubrics 52 (indirect discharge into groundwater) and 54, and without treatment in a wastewater treatment installation, is classified by flow: up to and including 2 m³/h class 3 if the wastewater contains no dangerous substances of annex 2C in concentrations above the classification criteria of art. 3 of annex 2.3.1 (or above the reporting limit where that limit is higher), class 2 if it does; more than 2 up to and including 100 m³/h class 2; more than 100 m³/h class 1; separating components of the aqueous medium on the basis of the difference in density (for example a hydrocarbon separator or grease trap), except centrifuges, is not a classified installation under rubric 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | 1° | tot en met 2 m3/h:\n3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3\n3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T\n3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T\n3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52. | Indirecte lozingen in grondwater"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"54. | kunstmatig aanvullen van grondwater"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.\n3.4. | 1°"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria"},{"id":"e20","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"}],"actor":{"text":"Whoever discharges industrial wastewater without treatment in a wastewater treatment installation; the classification list names no actor.","evidenceIds":["e1"]},"action":{"text":"The discharge falls in the class set by its flow and, up to 2 m³/h, by its content of dangerous substances.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Up to and including 2 m³/h: class 3 if the wastewater contains no dangerous substances in concentrations above the classification criteria, class 2 if it contains one or more of them in a higher concentration; more than 2 up to and including 100 m³/h: class 2; more than 100 m³/h: class 1.","evidenceIds":["e1","e2"]},{"text":"Rubric 3 covers only discharges in another way than those of rubric 52 (indirect discharges into groundwater) and rubric 54 (artificial recharge of groundwater).","evidenceIds":["e5","e6","e11"]},{"text":"Industrial wastewater is all wastewater that is not domestic wastewater, cooling water or dewatering water (art. 1.1.2). A mixture of industrial wastewater with domestic wastewater, cooling water and/or uncontaminated rainwater from the same environmental-technical unit, discharged together through a non-separated sewer network without the streams being separately controllable, counts as industrial wastewater as a whole (art. 4.2.1.2).","evidenceIds":["e12","e20","e13"]},{"text":"Where the classification criterion for dangerous substances of a parameter is lower than the reporting limit of art. 4 of annex 4.2.5.2, the reporting limit is used for that parameter (remark to rubric 3.4).","evidenceIds":["e14"]},{"text":"If the discharge cannot be classified by its flow per hour, these conversions may be used: the criterion x 10 is m³ a day, x 200 is m³ a month and x 2000 is m³ a year (rubric 3, remark 1).","evidenceIds":["e15"]}],"exceptions":[{"text":"Not classified under rubric 3 (remark 2, e)): separating components present in the aqueous medium on the basis of the difference in density between the polluted components and the aqueous medium (for example a hydrocarbon separator or grease trap), except centrifuges.","evidenceIds":["e3","e4"]},{"text":"Indirect discharge of industrial wastewater into groundwater is classified in rubric 52 whatever the flow: class 1 within water abstraction areas and protection zones type I, II or III (52.1.1, 2°), class 2 outside them (52.2, 2°).","evidenceIds":["e6","e10","e7","e9","e8"]},{"text":"Also not classified under rubric 3 (remark 2): separating coarse components with a sieve or grid (d), and discharging washing water from cleaning tunnel walls if the detergents are fully biodegradable (j). The list of remark 2 is longer.","evidenceIds":["e3","e17","e16"]},{"text":"Other rows of rubric 3 apply to industrial wastewater treated in a wastewater treatment installation (3.6.3) and to industrial wastewater from using surface water only for thermal energy storage with return to the same surface water (3.7).","evidenceIds":["e19","e18"]}],"quantities":[{"text":"Flow bands: up to and including 2 m³/h; more than 2 up to and including 100 m³/h; more than 100 m³/h.","evidenceIds":["e2"]},{"text":"Conversions by remark 1: 2 m³/h corresponds to 20 m³ a day, 400 m³ a month or 4,000 m³ a year; 100 m³/h to 1,000 m³ a day, 20,000 m³ a month or 200,000 m³ a year.","evidenceIds":["e15","e2"]}],"limitations":["Read in the archived Codex Vlaanderen copy of annex 1, rubrics 2 and 3 (flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03), version from 3 November 2026; later versions were not checked. The authentic Belgian Official Gazette text was not checked.","The letters in the columns after the class (such as M, T, A and M2) and the legal consequences of each class are not interpreted here. Remark 2 of rubric 3 lists other discharges and installations that are not classified (a) to j)); only d), e) and j) are stated here. Annexes 2C, 2.3.1 and 4.2.5.2 were not read.","The general conditions for discharging such wastewater into the public sewer are in lk-713c7116-fd45-48bb-9d26-45caa4531473.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the classification of rubric 3.4 and the density-separation exception of rubric 3, remark 2, e). Quotations re-checked against the archived text.","LR7 improvement 2026-12-26: the scope of rubric 3, the meaning of industrial wastewater, the reporting-limit rule, the conversions, further unclassified cases, the rows for groundwater, treated and thermal discharges, and a start date were added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e1","e2"],"note":"Atomic successor: annex 1, rubric 3.4 classification and rubric 3, remark 2, e)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e5","e6","e12","e20","e13"],"note":"Start of the archived Codex Vlaanderen versions of rubrics 2.3.4.2 to 3.7 and 46 to 56 of the classification list (annex 1 of VLAREM II) and of the quoted version of art. 1.1.2. Art. 4.2.1.2 stands in its version from 8 April 2025. An earlier version of the list may have had the same words before this date. The version of art. 1.1.2 from 12 December 2026 repeats the definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The quoted version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d

- inputSha256: `e3b4d5e9d67c1043dae6bd23ea4ace93b05c7d793a4c144d11994efce484c01b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (cited), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c1dd714caafd0ba0040a022b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d","kind":"threshold","title":"VLAREM II annex 1, classification list, subrubric 3.2, 2° (version from 3 November 2026): discharging, other than by the ways of rubrics 52 (indirect discharge into groundwater) and 54, and without treatment in a wastewater treatment installation, domestic wastewater other than from dwellings with a flow above 600 m³ a year, at a discharge point in a municipality whose municipal zoning plan is definitively adopted, is class 3 where the point lies in a central area, a collectively optimised or individually to-be-optimised outlying area or outside the zoning plan, and class 2 where it lies in a collectively to-be-optimised outlying area","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.2. | 1° | […]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf77ef008f2f82df17f6226","versionStart":"2014-10-04","quote":"De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52. | Indirecte lozingen in grondwater"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"54. | kunstmatig aanvullen van grondwater"}],"actor":{"text":"Whoever discharges such domestic wastewater; the classification list names no addressee.","evidenceIds":["e1"]},"action":{"text":"The discharge is classified in class 3 or class 2 of subrubric 3.2 according to the area in which the discharge point lies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Domestic wastewater other than from dwellings, with a flow of more than 600 m³ a year, discharged without treatment in a wastewater treatment installation.","evidenceIds":["e1"]},{"text":"The discharge point lies in a municipality whose municipal zoning plan is definitively adopted (2°); subrubric 3.2, 1° is printed only as '[…]'.","evidenceIds":["e2","e5"]},{"text":"The discharge is not made in a way listed in rubric 52 (indirect discharges into groundwater) or rubric 54 (artificial recharge of groundwater): rubric 3 covers only discharges of wastewater in another way.","evidenceIds":["e7","e8","e14"]}],"exceptions":[{"text":"Indirect discharge of domestic wastewater into groundwater follows rubric 52 instead: class 2 within water abstraction areas and protection zones type I, II or III (52.1.1, 1°), and not classified outside them (52.2).","evidenceIds":["e8","e13","e9","e12","e10"]},{"text":"Where such domestic wastewater is treated in a wastewater treatment installation, the installation with the discharge of its effluent falls under rubric 3.6.1 (class 3) instead.","evidenceIds":["e11"]}],"quantities":[{"text":"Flow of more than 600 m³ a year (exclusive lower limit).","evidenceIds":["e1","e6"]},{"text":"Class 3: discharge point in a central area, a collectively optimised or individually to-be-optimised outlying area, or outside the zoning plan.","evidenceIds":["e3"]},{"text":"Class 2: discharge point in a collectively to-be-optimised outlying area.","evidenceIds":["e4"]}],"limitations":["Source: per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, 'Rubriek 2.3.4.2. tot 3.7', from 3 November 2026). Subrubric 3.2, 1° is printed as '[…]'. Later versions of the classification list and the authentic Official Gazette text were not read. The further columns of the row (such as the letter after class 2) are not interpreted here.","What a class means for the permit or notification duty is set outside this list and is not stated here. The conditions for these discharges are in part 4 (art. 6.2.2.1.1 § 3; chapter 4.2 applies to domestic wastewater of rubric 3.2 under art. 4.2.1.1); see lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29 and lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a for art. 4.2.8.2.1.","Which area a discharge point lies in follows from the zoning plan, which was not consulted; Flie must not infer it.","Split from lk-a0aeede0-3e44-43cd-99b8-f90a41631124: this record states only the classes of subrubric 3.2, 2°.","LR7 improvement 2026-12-26: the scope of rubric 3 (not the ways of rubrics 52 and 54), rubrics 52.1.1, 52.2 and 3.6.1, and a start date were added.","Research proposition only, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a0aeede0-3e44-43cd-99b8-f90a41631124","evidenceIds":["e1"],"note":"Atomic successor: classes of subrubric 3.2, 2° of the classification list."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e7","e8"],"note":"Start of the archived Codex Vlaanderen versions of rubrics 2.3.4.2 to 3.7 and 46 to 56 of the classification list (annex 1 of VLAREM II). An earlier version of the list may have had the same words before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The quoted version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-sewage-plant-discharge-decree-2014 p-3f7766a88ca0688e33c65514 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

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

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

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

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-200fc8e16e24fda813b5f2de (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
Het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, gewijzigd bij het besluit van de Vlaamse Regering van 29 mei 2009, en de omzendbrief LNW 2005/01 met betrekking tot verwerking van het bedrijfsafvalwater via de openbare zuiveringsinfrastructuur van 23 september 2005, worden opgeheven.
Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig.
```

### flemish-sewage-plant-discharge-decree-2014 p-15128e1911ae8518f0c7f65f (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:
"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.".
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f5f2a076f03a6212de1d3216 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§4. Voor bestaande lozingen van bemalingswater gelden nieuwe of geactualiseerde toetsingswaarden als vermeld in paragraaf 3, 4°, binnen een termijn van achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In deze paragraaf wordt verstaan onder bestaande lozingen van bemalingswater: de lozingen van bemalingswater die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit is ingediend voor de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In afwachting gelden de toetsingswaarden, vermeld in paragraaf 3, 4°, als richtwaarde.
```

### flemish-sewage-plant-discharge-decree-2014 p-70ed37f7c9f4d07c953430c2 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
De Vlaamse Regering,
Gelet op de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, artikel 32septies, § 4, vervangen bij het decreet van 21 december 2012, en artikel 32septies, § 5, ingevoegd bij het decreet van 21 december 2012;
Gelet op het decreet van 28 juni 1985 betreffende de milieuvergunning, artikel 20bis, ingevoegd bij het decreet van 21 december 2012;
Gelet op het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
Gelet op het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
Gelet op het advies van de Inspectie van Financiën, gegeven op 12 september 2013;
Gelet op het gezamenlijk advies van de Milieu- en Natuurraad van Vlaanderen en de Sociaal-Economische Raad van Vlaanderen, gegeven op 9 december 2013;
Gelet op advies 55.041/1 van de Raad van State, gegeven op 12 februari 2014, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Leefmilieu, Natuur en Cultuur;
Na beraadslaging,
Besluit :
```

### flemish-sewage-plant-discharge-decree-2014 p-6d1aed826841380af34bcbc9 (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
Een noodaansluiting voor het lozen van bedrijfsafvalwater op een RWZI dat afkomstig is van een noodlozing ten gevolge van een calamiteit, wordt als een bijzondere voorwaarde vergund.
De volgende aspecten worden bij de beoordeling van de aansluitbaarheid van de noodlozing op de RWZI geëvalueerd:
1° punt 4° en 5° vermeld in het vierde lid van artikel 2, § 1;
2° de bijkomende maatregelen die tijdens de noodlozing door de exploitant genomen worden, en die als bijzondere voorwaarde in de vergunning opgelegd kunnen worden.
```

### flemish-sewage-plant-discharge-decree-2014 p-fccc1bda8e087f9eb48d1c12 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
De criteria en aspecten, vermeld in artikel 2 en 3, gelden als te hanteren regels voor alle diensten en instanties die bij het afvalwaterbeleid betrokken zijn.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4b1ad2f235ecee5f845fb190 (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (cited by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-29d2d7beb1c19ebd1607500f (context by lk-dc50d988-4eeb-4ec5-a9bc-73165921a779, lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-lez-amendment-decree-2019-09-06 p-ba1a447448efb2f95f1208a1 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;";
2° er wordt een punt 11° toegevoegd, dat luidt als volgt:
"11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-66cedbf30007429a51cd0639 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, 3°, wordt een punt d) toegevoegd, dat luidt als volgt:
"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;";
2° in paragraaf 1, 4°, e), wordt de zin "De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
3° in paragraaf 1, 4°, f), worden tussen de woorden "personen met een handicap" en de zinsnede ", waarvoor" de woorden "of voor het besturen door een persoon met een handicap" ingevoegd;
4° in paragraaf 1, 4°, f), wordt de zin "De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
5° in paragraaf 1, 4°, h), worden de woorden "een rolstoellift" vervangen door de woorden "een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen";
6° in paragraaf 1, 4°, wordt een punt j) toegevoegd dat luidt als volgt:
"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
7° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.";
8° in paragraaf 3 worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
9° in paragraaf 3 worden tussen het woord "staat" en de woorden "De volgende" de woorden "of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ" ingevoegd;
10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:
"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
```

### flemish-lez-amendment-decree-2019-09-06 p-458f0fd5ef659b473d39ce57 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
11° in paragraaf 5 wordt de zinsnede "24 uur" vervangen door de woorden "de dag" en worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
12° in paragraaf 6, 1°, wordt de zinsnede "en IV" vervangen door de zinsnede ", IV en V";
13° aan paragraaf 6, 1°, wordt de zinsnede "en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG" toegevoegd;
14° in paragraaf 6 wordt punt 8° opgeheven.
```

### flemish-lez-amendment-decree-2019-09-06 p-f9d7bbacd636fb4df66f7147 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:
"Art. 4. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;
2° de voertuigen, vermeld in artikel 2, § 1, eerste lid, 4°, e), f) en h), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 2° en 4°, a), van dit besluit;
3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit.
In afwijking van het eerste lid geldt er geen registratieverplichting voor:
1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;
2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt.
```

### flemish-lez-amendment-decree-2019-09-06 p-f4ed3d947f606081100234e8 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-amendment-decree-2019-09-06 p-29015e9c2464068b8e20f4fe (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 6, tweede lid, van hetzelfde besluit wordt het woord "vaststeller" telkens vervangen door het woord "LEZ-toezichthouder".
```

### flemish-lez-amendment-decree-2019-09-06 p-ecd7a95b5786e8fed007a010 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 7 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "inning bedoeld" vervangen door de zinsnede "inning en de consignatie, vermeld";
2° in het eerste lid wordt de zinsnede "artikel 10, § 9" vervangen door de zinsnede "artikel 10, § 9 en § 10,";
3° het tweede lid wordt opgeheven;
4° in het bestaande derde lid, dat het tweede lid wordt, wordt het woord "betaling" vervangen door het woord "inning";
5° na het bestaande derde lid, dat het tweede lid wordt, wordt een lid ingevoegd, dat luidt als volgt:
"Van de betaling die wordt uitgevoerd in het kader van een consignatie, wordt melding gemaakt in het verslag van vaststelling dat overeenkomstig artikel 10, § 10, vijfde lid, van het decreet van 27 november 2015, persoonlijk overhandigd wordt aan de overtreder.";
6° in het vijfde lid wordt tussen het woord "inning" en het woord "bepalen" de zinsnede "en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015," ingevoegd.
```

### flemish-lez-amendment-decree-2019-09-06 p-9549e4d5632fe24532f1c6d8 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020.
```

### flemish-lez-amendment-decree-2019-09-06 p-5bf4a26f9af7b1baf8944688 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2019-09-06 p-73ecc533f7004dbc81b0469b (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
DE VLAAMSE REGERING,
Gelet op het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, artikel 8, vervangen bij het decreet van 3 mei 2019, artikel 10, § 9, gewijzigd bij het decreet van 3 mei 2019, en § 10, ingevoegd bij het decreet van 3 mei 2019;
Gelet op het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones;
Gelet op het advies van de Inspectie van Financiën, gegeven op 1 juli 2019;
Gelet op advies 66.485/1/V van de Raad van State, gegeven op 29 augustus 2019, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Omgeving, Natuur en Landbouw;
Na beraadslaging,
Besluit :
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-a6683353b441e3e9125e7149 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Artikel 3 van hetzelfde besluit wordt vervangen door wat volgt:
“Art. 3. Bij het onderwerpen aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd in functie van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Hierop kan een uitzondering voorzien worden voor ceremonieel vervoer, voor voertuigen die blijkens hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:
a) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de dieselmotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2025: euro 4 of euro IV;
2) tot en met 31 december 2027: euro 5 of euro V;
3) tot en met 31 december 2030: euro 6 of euro VI;
4) vanaf 1 januari 2031: euro 6d of euro VI;
b) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de benzinemotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2034: euro 5 of euro V;
2) vanaf 1 januari 2035: euro 6 of euro VI;
c) voertuigen bedoeld in artikel 3, 1°, tweede lid, van dit besluit;
d) voertuigen voor ambulante handel, markten en foren;
3° onverminderd punt 2° kan aan alle voertuigen op maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie in functie van emissies vereist;
4° De gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating vermeld in punt 2°, a) en b), houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-4e617b78d7d23bcba0e9f679 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Aan artikel 4, §1, eerste lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;
2° in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”.
```

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 maart 2024.
- De Raad van State heeft spoedeisend advies gegeven op 26 april 2024 omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden. Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig..
Motivering
Dit besluit is gebaseerd op het volgende motief:
- oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-4a459a5e3a5756247c528e22 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, en artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 augustus 2022;
- De Milieu- en Natuurraad van Vlaanderen (MINA-raad) heeft advies gegeven op 24 november 2022;
- Er is op 20 juli 2023 bij de Raad van State een aanvraag ingediend voor een advies binnen 30 dagen, verlengd met 15 dagen, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Het advies is niet meegedeeld binnen die termijn. Daarom wordt artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, toegepast.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- De ervaring leert dat het besluit onvoldoende rekening houdt met bepaalde specifieke situaties. Daarom wordt een aantal sociale correcties aangebracht: de vrijstellingen worden uitgebreid naar de ouders van een gehandicapt kind dat bij de andere ouder is geregistreerd, naar mantelzorgers waarbij de mantelzorger en/of de zorgvrager gedomicilieerd is in de LEZ en naar voertuigen die omwille van medische redenen voorzien zijn van een automatische schakeling. De toepassing van het sociale tarief wordt niet langer enkel voorbehouden aan inwoners van de LEZ. Anderzijds worden de afwijkingsmogelijkheden voor bussen met een verlaagde instap geschrapt omdat deze afwijking oneigenlijk gebruikt wordt.
- Er zijn beperkte juridisch-technische correcties nodig, vooral wat betreft de verwijzingen naar het KB van 15 maart 1968.
- Net zoals voor de verkeersbelastingen wordt ervoor gekozen plug-in hybride wagens niet langer vrij te stellen, maar deze voertuigen net als de andere voertuigen te behandelen op basis van hun euronorm.
- Er moet tegemoet gekomen worden aan het arrest van de Raad van State dd. 1 februari 2022 (arrest nr. 252.839).
- Het is nodig om duidelijkheid te geven over de volgende fasen voor wat betreft de toegang van voertuigen tot de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-dfa4006431711e90e86b8cf9 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:
"Art. 3. Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, § 2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-rainwater-decree-2023 p-8281c20143db477b170b1bb9 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 8. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-d4734a86157a8be54a1371b6 (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§1. Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn.
```

### flemish-rainwater-decree-2023 p-1d9be1dc2daecbd80806940c (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§2. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening is de som van:
1° als het verhardingen betreft:
a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;
b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;
2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6.
Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter. Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont.
```

### flemish-rainwater-decree-2023 p-1e8423ac283d9964237eb30a (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§3. Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-rainwater-decree-2023 p-80ac819dd79e2985fc3d1a7e (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-71f295c02bdfd03acc21c734 (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.
Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.
Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld.
```

### flemish-rainwater-decree-2023 p-39d3675dfb606ce6eb9d117b (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§7. In dit artikel wordt verstaan onder bestaande gebouwen of bestaande overdekte constructies: de hoofdzakelijk vergunde of vergund geachte gebouwen of hoofdzakelijk vergunde of vergund geachte overdekte constructies die gebouwd zijn op het ogenblik van de vergunningsaanvraag of, als het over van vergunning vrijstelde handelingen betreft, op het ogenblik van de start van deze vrijgestelde handelingen.
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-350ba6c96e8c7f9c43be0ff0 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-328ef1266af566ca28702227 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 3. Als winningsafval opnieuw in uitgegraven ruimten wordt geplaatst, ontstaan door bovengrondse of ondergrondse winning, die na de sluiting mogen volstromen, neemt de exploitant de noodzakelijke maatregelen om de verslechtering van de waterstatus en bodemverontreiniging te voorkomen of tot een minimum te beperken, overeenkomstig § 1. De exploitant voorziet de afdeling, bevoegd voor milieuhandhaving, van de informatie die noodzakelijk is om te verzekeren dat voldaan is aan het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan.
```

### flemish-vlarem-ii-1995 p-4ad7574fb2ac926baa9965df (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 4. Bij een bekken waarin cyanide aanwezig is, verzekert de exploitant dat de concentratie van in zwak zuur scheidbaar cyanide in het bekken met behulp van de best beschikbare technieken wordt beperkt tot het laagst mogelijke niveau en, in elk geval, bij voorzieningen waaraan al een vergunning is verleend of die al in bedrijf zijn vóór de inwerkingtreding van deze afdeling dat de concentratie van in zwak zuur scheidbaar cyanide op het punt van lozing van de tailings uit de verwerkende inrichting in het bekken in elk geval niet meer bedragen dan 50 ppm vanaf de inwerkingtreding van deze afdeling, 25 ppm vanaf 1 mei 2013, 10 ppm vanaf 1 mei 2018 en 10 ppm bij voorzieningen waaraan een vergunning is verleend na de inwerkingtreding van deze afdeling.
Op verzoek van de afdeling bevoegd voor milieuhandhaving, toont de exploitant aan, door middel van een risicobeoordeling waarin rekening wordt gehouden met de specifieke omstandigheden van het terrein, dat die concentratiegrenzen niet verder hoeven te worden verlaagd.
```

### flemish-vlarem-ii-1995 p-33ec1df4e571c584a66080c6 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 6.1.0.2. (vanaf 2019-01-01)
De bepalingen van dit deel van dit besluit zijn getroffen in uitvoering van:
1° voor wat de bepalingen terzake de lozing van afvalwater betreft:
- artikel 3.1.2 en 3.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018
2° voor wat de bepalingen terzake verwarmings- en koelinstallaties betreft:
- artikel 1 van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging;
3° voor wat de bepalingen terzake bodem- en grondwaterverontreiniging (met name ondermeer stookolietanks) betreft:
- art. 3 van het decreet van 24 januari 1984 houdende maatregelen inzake grondwaterbeheer
4° voor wat de bepalingen terzake geluidshinder betreft:
- art. 1 van de wet van 18 juli 1973 op de geluidshinder
5° voor wat de bepalingen terzake lichthinder betreft:
- art. 2 en 3 van de wet van 12 juli 1985 betreffende de bescherming van de mens en van het leefmilieu tegen de schadelijke effecten en de hinder van niet-ioniserende straling, infrasonen en ultrasonen
6° voor wat de bepalingen terzake asbestbeheersing betreft:
- artikel 3.1.2 en 3.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en art. 1 van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging;
7° voor de bepalingen over elektromagnetische golven : artikel 3 van de wet van 12 juli 1985 betreffende de bescherming van de mens en van het leefmilieu tegen de schadelijke effecten en de hinder van niet-ioniserende straling, infrasonen en ultrasonen
8° voor wat de bepalingen ter zake verbranding in open lucht betreft:
- artikel 1 van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging.
9° voor de bepalingen over de beheersing van stofemissies tijdens bouw-, sloop- en infrastructuurwerken :
- artikel 1 van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-06bc6914fb616f546c4d46ce (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :
1° alle verplichtingen die voortvloeien uit de vergunning, inclusief bepalingen voor na de sluiting, worden nagekomen;
2° op elk moment middelen beschikbaar zijn voor de rehabilitatie van het terrein dat door de afvalvoorziening is aangetast, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist volgens de vergunning.
```

### flemish-vlarem-ii-1995 p-977d0bb92564b6a656f2c82c (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. De Openbare Vlaamse Afvalstoffenmaatschappij kan overeenkomstig artikel 5.2.4.7.2 aanspraak maken op de financiële zekerheid, vermeld in § 1.
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-ad8ba1eba00e2390191ca54a (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
202-177-1
bifenyl-4-ylamine
4-aminobifenyl xenylamine
2
92-87-5
612-042-00-2
202-199-1
benzidine
3
95-69-2
202-441-6
4-chloor-o-toluïdine
4
91-59-8
612-022-00-3
202-080-4
2-naftylamine
5
97-56-3
611-006-00-3
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Artikel 135 is van toepassing vanaf 1 augustus 2008.
4.
Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
LIJST VAN BIJLAGEN
BIJLAGE I
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE VIII
```

### eu-reach-regulation-1907-2006 p-92fedb2b5be912396f13b1cd (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE X
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 000 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
BIJLAGE XV
DOSSIERS
BIJLAGE XVI
SOCIAALECONOMISCHE ANALYSE
BIJLAGE XVII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
BIJLAGE I
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context by lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited by lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context by lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69, lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 10
▼M3
1.
Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen.
▼B
2.
De vervoersonderneming organiseert het werk van de bestuurders zoals bedoeld in lid 1 zodanig dat deze Verordening (EEG) nr. 3821/85 en hoofdstuk II van deze verordening kunnen naleven. De vervoersonderneming instrueert de bestuurder naar behoren, en zij controleert daartoe regelmatig of het bepaalde in Verordening (EEG) nr. 3821/85 en in hoofdstuk II van de onderhavige verordening wordt nageleefd.
3.
De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land.
Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan. De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemingen, expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer aan deze verordening voldoen.
5.
a)
Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:
i)
zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;
b)
```

### eu-driving-times-regulation-561-2006 p-148f87920c29d12a6b24b739 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);
c)
de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2.
HOOFDSTUK IV
UITZONDERINGEN
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-95ff0c1e7397c9c4c9bb49df (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
de voor dat vervoer gebruikte voertuigen worden bestuurd door personeel dat in dienst is van de ondernemer van goederenvervoer over de weg of hem krachtens een contractuele verplichting ter beschikking is gesteld;
iv)
de voertuigen waarmee de goederen worden vervoerd, zijn eigendom van de ondernemer van goederenvervoer over de weg, door hem op afbetaling gekocht of gehuurd, en
v)
het desbetreffende vervoer is slechts een secundaire bedrijvigheid in het kader van de algemene werkzaamheden van de ondernemer van goederenvervoer over de weg;
g)
goederenvervoer met motorvoertuigen met een toegestane maximumsnelheid van ten hoogste 40 km per uur.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-964aff1263e691484fb53cf3 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 465
Voorschriften voor bestuurders
1
Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:
a)
zijn houder van een overeenkomstig bijlage 31, deel B, afdeling 1, afgegeven getuigschrift van vakbekwaamheid, en
b)
houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4.
2.
Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-cdd2c8e75b666f73db082cec (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 466
Voorschriften voor voertuigen
1.
Een Partij mag het gebruik op haar grondgebied van een voertuig dat een rit als bedoeld in artikel 462 uitvoert, niet weigeren of verbieden indien het voertuig voldoet aan de voorschriften van bijlage 31, deel C, afdeling 1.
2.
Voertuigen die de in artikel 462 bedoelde ritten uitvoeren, zijn uitgerust met een tachograaf die is gebouwd, geïnstalleerd, gebruikt, getest en gecontroleerd overeenkomstig bijlage 31, deel C, afdeling 2.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f3699c950026c88ef09ff85b (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
de geplande reis ten minste acht uur zal duren; en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
13.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze afdeling valt, of om terug te keren van die plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en kan beschikken over een slaapcabine, bed of slaapbank.
14.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze afdeling valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze afdeling valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als "andere werkzaamheden".
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f9a55a67f247228df73605c7 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 7
Aansprakelijkheid van ondernemers van goederenvervoer over de weg
1.
Ondernemers van goederenvervoer over de weg uit een Partij mogen bestuurders die zij in dienst hebben of die hun ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze afdeling aan te moedigen.
2.
Ondernemers van goederenvervoer over de weg uit een Partij organiseren het vervoer over de weg en geven passende instructies aan de bemanningsleden op een zodanige manier dat die bemanningsleden aan de bepalingen van deze afdeling kunnen voldoen.
3.
Ondernemers van goederenvervoer over de weg uit een Partij zijn aansprakelijk voor inbreuken van hun bestuurders, ook wanneer die inbreuken zijn begaan op het grondgebied van de andere Partij.
Onverminderd het recht van de Partijen om de ondernemers van goederenvervoer over de weg volledig aansprakelijk te stellen, kunnen Partijen die aansprakelijkheid laten afhangen van de vraag of de ondernemer een inbreuk tegen de leden 1 en 2 heeft begaan. De Partijen mogen alle bewijsstukken in overweging nemen die kunnen staven dat de ondernemer van goederenvervoer over de weg redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemers van goederenvervoer over de weg, expediteurs, bevrachters, hoofd- en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer in overeenstemming zijn met deze afdeling.
5.
Een ondernemer van goederenvervoer over de weg die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met deel B, afdeling 4, artikel 2, punt f), g) of h), en die onder het toepassingsgebied van deze afdeling vallen:
i)
zorgt ervoor dat alle relevante gegevens, zo vaak als door de betrokken Partij is voorgeschreven, van de voertuigunit en de bestuurderskaart worden gedownload, en dat de relevante gegevens frequenter worden overgebracht om ervoor te zorgen dat alle door of voor die ondernemer van goederenvervoer over de weg verrichte activiteiten worden overgebracht; en
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden gedownload, gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de ondernemer van goederenvervoer over de weg rechtstreeks of op afstand toegankelijk zijn.
Voor de toepassing van dit lid heeft "gedownload" de betekenis die daaraan wordt toegekend in deel C, afdeling 2, artikel 2, lid 2, punt h).
De uiterste termijn waarbinnen de relevante gegevens uit hoofde van punt i) van dit lid moeten worden gedownload, bedraagt 90 dagen voor gegevens van de voertuigunit en 28 dagen voor gegevens van de bestuurderskaart.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-c26844da2320b0db863168bd (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 8
Uitzonderingen
1.
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 4, 5 en 6, voor zover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder tekent uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aan op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
2.
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 4, leden 1 en 2, en van artikel 6, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Elke verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
3.
Mits de verkeersveiligheid daardoor niet in het gedrang komt, mag elke Partij, en in het geval van de Unie, een lidstaat voor het eigen grondgebied of, met instemming van de andere Partij, voor het grondgebied van de andere Partij, uitzonderingen toestaan op de artikelen 3 tot en met 6, en die uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere ondernemers voor goederenvervoer over de weg niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw-, tuinbouw-, bosbouw-, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat die voertuigen bezit, huurt of leaset;
d)
voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden door aanbieders van universele diensten voor het bezorgen van goederen in het kader van de universele dienst. Die voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dat vervoer niet de hoofdactiviteit van de bestuurder is;
e)
```

### eu-driving-times-regulation-561-2006 p-7addc1c2f58720f7775614e6 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 28
Verordening (EEG) nr. 3820/85 wordt ingetrokken en vervangen door deze verordening.
Niettemin blijft artikel 5, leden 1, 2 en 4 van Verordening (EEG) nr. 3820/85 van toepassing tot de in artikel 15, lid 1, van Richtlijn 2003/59/EG vermelde data.
```

### eu-driving-times-regulation-561-2006 p-764b4abe0dc0a3a746db2e0b (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
Artikel 29
Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
( 1 ) Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels voor toegang tot de internationale markt voor touringcar- en autobusdiensten en tot wijziging van Verordening (EG) nr. 561/2006 (PB L 300 van 14.11.2009, blz. 88).
( 2 ) Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer (PB L 60 van 28.2.2014, blz. 1).
( 3 ) Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad van 11 december 2013 betreffende richtsnoeren van de Unie voor de ontwikkeling van het trans-Europees vervoersnetwerk en tot intrekking van Besluit nr. 661/2010/EU (PB L 348 van 20.12.2013, blz. 1).
( 4 ) PB L 15 van 21.1.1998, blz. 14.
( 5 ) Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie (“de IMI-verordening”) (PB L 316 van 14.11.2012, blz. 1).
( 6 ) Uitvoeringsverordening (EU) 2016/799 van de Commissie van 18 maart 2016 tot uitvoering van Verordening (EU) nr. 165/2014 van het Europees Parlement en de Raad tot vaststelling van de eisen voor de constructie, het testen, de installatie, de bediening en de reparatie van tachografen en hun onderdelen (PB L 139 van 26.5.2016, blz. 1).
( 7 ) PB L 72 van 25.3.1993, blz. 33.
( 8 ) Richtlijn 2006/22/EG van het Europees Parlement en de Raad van 15 maart 2006 inzake minimumvoorwaarden voor de uitvoering van de Verordeningen (EG) nr. 561/2006 en (EU) nr. 165/2014 en van Richtlijn 2002/15/EG betreffende voorschriften van sociale aard voor het wegvervoer en tot intrekking van Richtlijn 88/599/EEG van de Raad (PB L 102 van 11.4.2006, blz. 35).
( 9 ) PB L 123 van 12.5.2016, blz. 1
( 10 ) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
( *1 ) PB L 102 van 11.4.2006, blz. 1.”
( *2 ) PB L 80 van 23.3.2002, blz. 35.”;
( *3 ) PB L 102 van 11.4.2006, blz. 1 ”
```

### eu-driving-times-regulation-561-2006 p-1e91e318ee20845929306966 (cited by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
02006R0561 — NL — 31.12.2024 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 15 maart 2006
tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad
(Voor de EER relevante tekst)
(PB L 102 van 11.4.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 1073/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
L 300
88
14.11.2009
►M2
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD van 4 februari 2014
```

### eu-driving-times-regulation-561-2006 p-5498413ebd51948f8f2f01d5 (context by lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297)

```text
L 60
1
28.2.2014
►M3
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M4
VERORDENING (EU) 2024/1258 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
L 1258
1
2.5.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 079, 25.3.2011, blz. 26 (561/2006)
►C2
Rectificatie, PB L 195, 20.7.2016, blz. 83 (561/2006)
▼B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-03ac897c5555cebbd8f9c2c2 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§8. In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997, waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 3 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-642a4a98d289d9215498b0fa (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§6. In tankenparken met bestaande houders zoals vermeld in paragraaf 1 die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12.
```

### flemish-vlarem-ii-1995 p-5a4d8e12a56114b773aeb567 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-c62cb2d4d53722322bac7b4d (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.4.1.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-9d6ec49501613d70f7803e6a (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-1995 p-e8ce2e1eb0d0e72cd9d78dae (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-1995 p-d52185ed5ee9042aaeb28a65 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarel-2010 p-2a25f128679f322b5e3df4a2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
2° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
5° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-efaba3f47c17a52d8a6294cc (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART. 41. (vanaf 2016-09-05 tot 2026-12-31)
```

### flemish-vlarel-2010 p-fdac1d6257da55cc3161f15a (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§ 1. De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar.
```

### flemish-vlarel-2010 p-04860d613f02cc62d8c15e96 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§ 2. De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-24139afa5fda34afe0bffdc9 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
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

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a948a532dd75c9691d9488ba (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 55. (vanaf 2027-01-01)
In artikel 32, §2, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden punt 5° en punt 15° opgeheven;
2° in het derde lid wordt de laatste zin opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ebd2c53ff3e35551fd2835fa (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 56. (vanaf 2027-01-01)
In hoofdstuk 8, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3016bfd2fa006a2eabd3c424 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 58. (vanaf 2027-01-01)
In artikel 54/1, §2, eerste lid, 1°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART. 41. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-482fa78652b49843b57c8df2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART. 54/1. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-0e8c2a379fa91ff41f199a3a (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 51. (vanaf 2027-01-01)
In artikel 4, 43°, a), van het VLAREL van 19 november 2010, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en vervangen bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9c71cff23ff7ea37b50ee366 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 52. (vanaf 2027-01-01)
In artikel 6 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 3° wordt opgeheven;
2° in punt 4° wordt de zinsnede “artikel 4.1.9.1.2, §3,” vervangen door de zinsnede “artikel 4.1.9.2.2, §2 en 3,”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ffd13984297c0ee266b3748e (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 53. (vanaf 2027-01-01)
In hoofdstuk 4, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 december 2024, wordt onderafdeling 3, die bestaat uit artikel 18 en 19, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-environment-amendment-decree-2016-03-18 p-273fe3dfb2a358c06abddf02 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
Art. 40/3. De erkende technicus, vermeld in artikel 6, 2°, g) tot en met i) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
3° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
4° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.".
```

### flemish-environment-amendment-decree-2016-03-18 p-602912bee6da37721e2e4b51 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 236. (vanaf 2016-09-05)
Aan artikel 41 van hetzelfde besluit wordt een paragraaf 3 toegevoegd, die luidt als volgt :
" § 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.".
```

### flemish-environment-amendment-decree-2016-03-18 p-cfd31091414cd62585632fdd (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
ART 237. (vanaf 2016-09-05)
In artikel 42 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 1 maart 2013, worden de volgende wijzigingen aangebracht :
1° aan punt 2°, c), wordt het woord "bezitten" toegevoegd;
2° in punt 7° wordt het woord "ambtenaren" vervangen door het woord "personeelsleden".
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c1dd714caafd0ba0040a022b (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
46. | 1° | a) | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
46. | 1° | b) | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
46. | 2° | a) | | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | O
46. | 2° | b) | | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | O
46. | 3° | a) | | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | O
46. | 3° | b) | | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | O
47. | ...
47. | ...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
48.1.1. | 1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
48.1.1. | 1° | a) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | 2 | | | | A
48.1.1. | 1° | b) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | 1 | | A | M2 | A
48.1.1. | 2° | overige opslagplaatsen voor IMDG-goederen | | | | | | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | | | | | | | 3
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-2d72fa730f31273990bc64b4 (context by lk-f80622b4-a288-4de8-9d82-02193918dd5d)

```text
ART. 4.2.6.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-f80622b4-a288-4de8-9d82-02193918dd5d, lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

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

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-1995 p-1bf77ef008f2f82df17f6226 (cited by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
§ 3. De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit.
```

### flemish-vlarem-ii-1995 p-cbea27a63f47bcc5017927a3 (context by lk-0e43bbf9-bbf0-40d8-bf88-bfbfebe2d71d)

```text
ART. 6.2.2.5.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

