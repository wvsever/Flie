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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-17e89d2c-949a-442a-87e8-bd46f07a93a0

- inputSha256: `874b516f9eb05505612c7155dc9e4f5135a56dc531e9092ff25cc60c021a14d1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17e89d2c-949a-442a-87e8-bd46f07a93a0","kind":"obligation","title":"Directive: stop market placement if EC type-examination not renewed","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Stop placing the machinery concerned on the market if EC type-examination certificate validity is not extended.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination validity not extended.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2

- inputSha256: `195c85a539e3ccede03f64fc66e09e3753449e1e2172b0dc17ab3c6dc1a73f81`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (context), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (cited), eu-machinery-directive-2006-42/p-7363ea3b486eefc7ab840cc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2","kind":"deadline","title":"Full quality assurance: periodic audit coverage","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cc26a72ec76df1a44e5dd6e6","quote":"De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd."}],"actor":{"text":"Notified body supervising an approved quality system.","evidenceIds":["e1"]},"action":{"text":"Plan periodic audits to cover all elements in each three-year period.","evidenceIds":["e1"]},"timing":[{"text":"All elements audited in each three-year period.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-35cc89af-af6c-4c1f-928f-434952a06587

- inputSha256: `d21b9addcad19446f59a7a8ef9138e7b45dfd61d3f699cf44be91361533443f8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (context), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (cited), eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35cc89af-af6c-4c1f-928f-434952a06587","kind":"obligation","title":"Directive: application for full quality assurance assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-02d6bc769327c8c4a8ac2767","quote":"De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan."}],"actor":{"text":"Manufacturer or authorised representative using full quality assurance","evidenceIds":["e1"]},"action":{"text":"Apply to a notified body of choice for evaluation of the quality system.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-496dd14b-c212-4673-bf55-097430b2bf25

- inputSha256: `feaec94543ac8e6f25ee5c61b5f3add35d21d4f6184979b2ebbed3c4b6ecb4c8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-241683d68744746965522f25 (context), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (cited), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496dd14b-c212-4673-bf55-097430b2bf25","kind":"obligation","title":"Directive: incorporation declaration authority undertaking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4d4234b5a2521172750695ef","quote":"een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;"}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include an undertaking to provide relevant information to national authorities on reasoned request, specifying transmission method without prejudice to intellectual property rights.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008

- inputSha256: `802baa6226df3b015cabd5fc0642b97757f57f60052cc8142e214944215bad9c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-6b1fd6ad44b2d4c889616bde (context), eu-machinery-directive-2006-42/p-fdab5a15d9427fe6aed3af34 (cited), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008","kind":"obligation","title":"Machinery directive national penalties","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-fdab5a15d9427fe6aed3af34","quote":"De sancties moeten doeltreffend, evenredig en afschrikkend zijn."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Establish and enforce effective, proportionate and dissuasive penalties for breaches of national implementing provisions.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006

- inputSha256: `4570e6ccfa8ded97c78ae1c93fcb6841fbb2c5ba0bce002459ad40abc94d17a3`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-925b58c9a4f5ec55f4490f7b (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (cited), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006","kind":"definition","title":"Machinery delegated act objection period","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."}],"actor":{"text":"European Parliament and Council","evidenceIds":["e1","e2"]},"action":{"text":"Article 8(1) delegated act enters into force only in absence of objection within three months after notification or earlier agreement by both institutions not to object; period extends by two months on initiative of either.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-88e9bf29-6525-4648-84cf-c01e462e0837

- inputSha256: `6af5a392edf60a3b6f186cece16a088de46f384c81ca0d5d4304f1efe9e7f60f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (cited), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-88e9bf29-6525-4648-84cf-c01e462e0837","kind":"obligation","title":"Directive: powered roof support controls","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-851996009f9512abcb30cabd","quote":"De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling."}],"actor":{"text":"Manufacturer of walking supports for underground work","evidenceIds":["e1"]},"action":{"text":"Design and position controls so operators are sheltered by a support during shifting, and protect controls against unintended activation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-8e2c7a9b-e8d2-4c71-9a3b-f1e7a9c20007

- inputSha256: `469c6eb0587b598955c82f6ce3dbcc1199add2856e3dc19f79e8ca01fedd869c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e2c7a9b-e8d2-4c71-9a3b-f1e7a9c20007","kind":"exception","title":"Machinery crisis authorisation instead of notified body assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures."}],"actor":{"text":"Member State and requesting economic operator","evidenceIds":["e1"]},"action":{"text":"Member State may on duly reasoned request authorise specified crisis-relevant machinery on its territory without notified-body assessment under Article 12 only where compliance with all applicable essential health and safety requirements has been demonstrated using authorisation procedures.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-9a3d8f1c-e8d2-4c71-9a3b-f1e7a9c20008

- inputSha256: `d40a196ab52d961b5a544c74048b33878767aa9d25ea6b0ea1b9f2156cf41011`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a3d8f1c-e8d2-4c71-9a3b-f1e7a9c20008","kind":"obligation","title":"Machinery crisis authorisation manufacturer responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"Fabrikanten van machines waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures."}],"actor":{"text":"Manufacturer using crisis authorisation procedure","evidenceIds":["e1"]},"action":{"text":"Declare on own responsibility that machinery meets all applicable Annex I essential health and safety requirements and comply with conformity assessment procedures specified by competent national authority.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a11d26e2-13c4-4d58-ae64-a22fec451169

- inputSha256: `f245e4f4800cd76ecf9d70fef5be003f5cb6ef7559d07ef5be9a2bb6d07d34ff`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context), eu-machinery-directive-2006-42/p-a2b5050195980d2ad1e7507b (cited), eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a11d26e2-13c4-4d58-ae64-a22fec451169","kind":"obligation","title":"Full quality assurance: proposed quality-system changes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a2b5050195980d2ad1e7507b","quote":"De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."}],"actor":{"text":"Manufacturer or authorised representative under the full quality assurance procedure.","evidenceIds":["e1"]},"action":{"text":"Notify the notified body that approved the quality system of each proposed change to it.","evidenceIds":["e1"]},"conditions":[{"text":"The quality system was approved by that notified body.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions."]}
```

## lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009

- inputSha256: `36c6c6edccda4121939af2d915a6ca453c0d33e12c274371df590e22c1864aee`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (context), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (cited), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009","kind":"prohibition","title":"Machinery crisis authorisation CE marking restriction","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e4a803bdc0a3ba67567fef3e","quote":"In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing."}],"actor":{"text":"Manufacturer using Article 21 quinquies(1) authorisation","evidenceIds":["e1"]},"action":{"text":"Do not affix CE marking to machinery authorised under paragraph 1; Article 6 does not apply to that machinery.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002

- inputSha256: `6620bc051639b06661b1cae5d87f881296df49fba7b1bacb096a9e5fd3815757`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (context), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (cited), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002","kind":"exception","title":"Machinery temporary laboratory research exclusion","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-03a902515415f41c171e2c06","quote":"machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;"}],"actor":{"text":"Manufacturer or user of research machinery","evidenceIds":["e1"]},"action":{"text":"Article 1(2)(h) excludes machinery specifically designed and constructed for research purposes for temporary laboratory use.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-aae3493f-de40-4110-95dc-2a34796fd10b

- inputSha256: `ff933030a23c21fc7979b1aad4e260cdfba0317e3ec939b78752bf59ec8c0706`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cc26a72ec76df1a44e5dd6e6 (context), eu-machinery-directive-2006-42/p-7363ea3b486eefc7ab840cc3 (cited), eu-machinery-directive-2006-42/p-99340c5c71b046da9c50a10e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aae3493f-de40-4110-95dc-2a34796fd10b","kind":"obligation","title":"Directive: inspection body liability insurance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7363ea3b486eefc7ab840cc3","quote":"De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht."}],"actor":{"text":"Inspection body","evidenceIds":["e1"]},"action":{"text":"Obtain liability insurance unless legal liability is covered by the State under national law or inspections are performed directly by the Member State.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-b186acee-3c83-4a14-9cee-704d07be2b28

- inputSha256: `dbcba515fa6412e13210ef285f68a93fb2fcbbc4469d83a2ca1a348f0aa358ce`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (context), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (cited), eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b186acee-3c83-4a14-9cee-704d07be2b28","kind":"obligation","title":"Directive: testing partly completed machinery for safe assembly","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d072b41dd7eb81ac3a8e47cf","quote":"De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Perform necessary research and tests on components, accessories or the partly completed machine to determine whether design and construction allow safe assembly and use, and include reports and results in technical documentation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635

- inputSha256: `bacda383a63f5f637923365b70f00b6ab83fd80a685c75252e644445498cf310`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635","kind":"obligation","title":"Directive: notification of changes to approved type","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen."}],"actor":{"text":"EC type-examination applicant and notified body","evidenceIds":["e1"]},"action":{"text":"Notify notified body holding technical file of all changes to approved type; notified body examines changes and confirms existing certificate or issues a new one if changes may jeopardise conformity with essential requirements or intended use conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Any changes to approved type; new certificate if conformity or use conditions may be jeopardised.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a

- inputSha256: `18c1d29339f1c011ec3227afb4f67ddaab155b6abd8e2f65e445e0b50e3a4336`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (cited), eu-machinery-directive-2006-42/p-c0f1c0b18d7e0fccc0a93353 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a","kind":"exception","title":"Machinery crisis alternative standards presumption of conformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ee33387469d7f72d6af84ebe","quote":"Onverminderd artikel 7 worden machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ee33387469d7f72d6af84ebe","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien."}],"actor":{"text":"Manufacturer of machinery covered by Article 21 sexies implementing act","evidenceIds":["e1","e2"]},"action":{"text":"Machinery complying with designated alternative standards or common specifications or parts thereof is presumed compliant with covered Annex I requirements; manufacturers cannot rely on that presumption from day after emergency phase expires or is deactivated.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Separate paragraph 6 preservation for machinery already placed on market or put into service.","evidenceIds":["e1","e2"]}],"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce

- inputSha256: `6ffdc6c759751452f24bd59697ffb3ab08c52d1eda2cf3e4aee6fff4bbdd0f57`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce","kind":"deadline","title":"Directive: EC type-examination five-year review","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren."}],"actor":{"text":"Manufacturer holding EC type-examination certificate","evidenceIds":["e1"]},"action":{"text":"Request the notified body to review certificate validity every five years.","evidenceIds":["e1"]},"timing":[{"text":"Every five years.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-c6c171d3-4f4a-4748-bb6d-32369566c409

- inputSha256: `b3e3ee88786d1c0704c5d1e0bd51fc0d5eaac1ac1a48931c537fbb6636cd6416`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6c171d3-4f4a-4748-bb6d-32369566c409","kind":"deadline","title":"Directive: EC type-examination document retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten."}],"actor":{"text":"Manufacturer and notified body","evidenceIds":["e1"]},"action":{"text":"Manufacturer and notified body retain copy of EC type-examination certificate, technical file and related documents for fifteen years from certificate issuance.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination certificate issued.","evidenceIds":["e1"]}],"timing":[{"text":"15 years from issuance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007

- inputSha256: `dc9fa15056ada9c3867c8c4c9acf4e0251409e2d69866c7364e0e7ec0de52147`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-375855448035a9765232865d (context), eu-machinery-directive-2006-42/p-7fe620f9391f7db728309a22 (cited), eu-machinery-directive-2006-42/p-64850fc8a99dccfefedcfcde (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007","kind":"obligation","title":"Machinery directive confidentiality","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet."}],"actor":{"text":"Member State and persons involved in applying directive","evidenceIds":["e1","e2","e3"]},"action":{"text":"Protect confidential information obtained during duties, including industrial, professional and business secrets, except disclosure necessary to protect health and safety; preserve required information exchanges and warnings.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006

- inputSha256: `511b08cd9667cbd9244747f8766613d0d4f7aeacc2190561fb695dd8869f955c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context), eu-machinery-directive-2006-42/p-b74e077bb31d691715595e41 (cited), eu-machinery-directive-2006-42/p-9ae7cf83d1d3ed6af6cb6683 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006","kind":"obligation","title":"Machinery notified body certificate restriction on nonconformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b74e077bb31d691715595e41","quote":"Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant."}],"actor":{"text":"Notified body","evidenceIds":["e1"]},"action":{"text":"Suspend, withdraw or restrict certificate or approval with proportionate and detailed reasons where manufacturer fails applicable requirements or approval should not have been granted, unless appropriate manufacturer corrective measures ensure compliance.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9

- inputSha256: `b53e67d42083d732c70a8afebeb41c064646b58583a15e9d543db1425d2da517`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (cited), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9","kind":"deadline","title":"Directive: original incorporation declaration retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-682550577e12b75390a5819a","quote":"De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Retain the original EC declaration of incorporation for at least ten years after the last manufacturing date.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years after the last manufacturing date.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (context by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-b186acee-3c83-4a14-9cee-704d07be2b28, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
3. De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn.
BIJLAGE IX
EG-typeonderzoek
EG-typeonderzoek: de handeling waarbij een aangemelde instantie vaststelt en verklaart dat een representatief model van de in bijlage IV bedoelde machine (hierna „het type” genoemd) aan de bepalingen van deze richtlijn voldoet.
1. Voor ieder type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder A, samen.
2. Voor ieder type vraagt de fabrikant of diens gemachtigde bij een aangemelde instantie van zijn keuze een EG-typeonderzoek aan.
De aanvraag omvat:
—
naam en adres van de fabrikant en, in voorkomend geval, van diens gemachtigde,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend,
—
het technische dossier.
Bovendien stelt de aanvrager een exemplaar van het type ter beschikking van de aangemelde instantie. De aangemelde instantie kan om meer exemplaren verzoeken indien dit nodig is voor het keuringsprogramma.
3. De aangemelde instantie verricht de volgende handelingen:
3.1.
onderzoekt het technische dossier, controleert of het type in overeenstemming hiermee is vervaardigd en identificeert de onderdelen die zijn ontworpen overeenkomstig de toepasselijke bepalingen van de in artikel 7, lid 2, bedoelde normen, alsook de onderdelen die zijn ontworpen zonder dat de desbetreffende bepalingen van die normen in acht werden genomen;
3.2.
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om na te gaan of de door de fabrikant gekozen oplossingen aan de essentiële gezondheids- en veiligheidseisen van de richtlijn voldoen ingeval de in artikel 7, lid 2, bedoelde normen niet zijn toegepast;
3.3.
```

### eu-machinery-directive-2006-42 p-6e01967bb1a7c01ea9cb11ff (cited by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-35cc89af-af6c-4c1f-928f-434952a06587, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om, indien de in artikel 7, lid 2, bedoelde geharmoniseerde normen zijn gehanteerd, na te gaan of deze ook daadwerkelijk zijn toegepast;
3.4.
stelt in overleg met de aanvrager de plaats vast waar wordt gecontroleerd of het type gebouwd is in overeenstemming met het betrokken technische dossier en waar de noodzakelijke onderzoeken, metingen en proeven zullen worden verricht.
4. Indien het type aan de bepalingen van deze richtlijn voldoet, verstrekt de aangemelde instantie een verklaring van EG-typeonderzoek aan de aanvrager. Op de verklaring staan de naam en het adres van de fabrikant en diens gemachtigde, de nodige gegevens ter identificatie van het goedgekeurde type, de controlebevindingen en de eventuele voorwaarden waaronder de verklaring geldig is.
De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten.
5. Indien het type niet aan de bepalingen van deze richtlijn voldoet, weigert de aangemelde instantie de aanvrager een verklaring van EG-typeonderzoek te verstrekken en motiveert zij de weigering uitvoerig. Zij stelt de aanvrager, de overige aangemelde instanties en de lidstaat die haar heeft aangemeld in kennis. Er moet in een beroepsprocedure worden voorzien.
6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen.
7. De Commissie, de lidstaten en de overige aangemelde instanties kunnen desgewenst een afschrift van de verklaringen van EG-typeonderzoek krijgen. Als zij hiertoe een met redenen omkleed verzoek indienen, kunnen de Commissie en de lidstaten ook een afschrift van het technische dossier en van de resultaten van door de aangemelde instantie uitgevoerde onderzoeken krijgen.
8. De dossiers en de briefwisseling betreffende de EG-typeonderzoeksprocedures worden opgesteld in de officiële Gemeenschapstaal/talen van de lidstaat waar de aangemelde instantie gevestigd is, dan wel in een door deze instantie geaccepteerde officiële Gemeenschapstaal.
9. Geldigheid van de verklaring van EG-typeonderzoek
9.1. De aangemelde instantie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de verklaring van EG-typeonderzoek geldig blijft. Zij brengt de fabrikant op de hoogte van elke belangrijke wijziging die gevolgen kan hebben voor de geldigheid van de verklaring. De aangemelde instantie trekt verklaringen die niet meer geldig zijn in.
9.2. De fabrikant van de machine in kwestie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de betrokken machine aan de desbetreffende stand van de techniek voldoet.
9.3. De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren.
Indien de aangemelde instantie oordeelt dat, rekening houdend met de stand van de techniek, de verklaring geldig blijft, verlengt zij de geldigheidsduur van de verklaring voor een nieuwe periode van vijf jaar.
De fabrikant en de aangemelde instantie bewaren een afschrift van deze verklaring, van het technische dossier en van alle desbetreffende documenten voor een periode van 15 jaar na de datum waarop de verklaring is afgegeven.
9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine.
BIJLAGE X
Volledige kwaliteitsborging
Deze bijlage beschrijft de beoordeling van de overeenstemming van de in bijlage IV bedoelde machines door middel van een systeem voor volledige kwaliteitsborging. Het beschrijft de procedure op grond waarvan een aangemelde instantie het kwaliteitssysteem evalueert en goedkeurt, en toeziet op de toepassing ervan.
1. De fabrikant hanteert een goedgekeurd kwaliteitssysteem voor ontwerp, fabricage, eindcontrole en testen als omschreven in punt 2 en is onderworpen aan het in punt 3 omschreven toezicht.
```

### eu-machinery-directive-2006-42 p-02d6bc769327c8c4a8ac2767 (cited by lk-17e89d2c-949a-442a-87e8-bd46f07a93a0, lk-35cc89af-af6c-4c1f-928f-434952a06587, lk-a11d26e2-13c4-4d58-ae64-a22fec451169, lk-b60c85bd-bf67-4bdb-b9c3-4f66464b0635, lk-bd08d9ce-4b9d-4c8f-a2ef-ad45cbe395ce, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
2. Kwaliteitssysteem
2.1. De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan.
Deze aanvraag bevat de volgende gegevens:
—
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde,
—
de plaatsen van ontwerp, fabricage, inspectie, testen en opslag van de machines,
—
het in bijlage VII, onder A, beschreven technisch dossier voor één model van elke van de in bijlage IV opgesomde categorieën machines die hij wil gaan fabriceren,
—
de documentatie over het kwaliteitssysteem,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.2. Het kwaliteitssysteem moet waarborgen dat de machines in overeenstemming zijn met de bepalingen van deze richtlijn. Alle door de fabrikant gevolgde beginselen, eisen en bepalingen moeten systematisch en ordelijk worden aangegeven in een documentatie van schriftelijk vastgelegde maatregelen, procedures en instructies. De documentatie over het kwaliteitssysteem moet ervoor zorgen dat de kwaliteits- en proceduremaatregelen, zoals kwaliteitsprogramma's, -plannen, -handleidingen en -rapporten, door iedereen op dezelfde manier kunnen worden geïnterpreteerd.
De documentatie bevat met name een deugdelijke beschrijving van:
—
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot het ontwerp en de kwaliteit van de machines,
—
de technische specificaties van het ontwerp, met inbegrip van de normen die zullen worden toegepast en, indien de in artikel 7, lid 2, bedoelde normen niet volledig worden toegepast, de middelen die worden aangewend om te waarborgen dat aan de essentiële gezondheids- en veiligheidseisen van deze richtlijn wordt voldaan,
—
```

### eu-machinery-directive-2006-42 p-a2b5050195980d2ad1e7507b (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-35cc89af-af6c-4c1f-928f-434952a06587, lk-a11d26e2-13c4-4d58-ae64-a22fec451169)

```text
de controle- en keuringstechnieken voor het ontwerp, de procédés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machines waarop deze richtlijn betrekking heeft,
—
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procédés, alsmede de in dat verband systematisch toe te passen maatregelen,
—
de onderzoeken en testen die voor, tijdens en na de fabricage zullen worden verricht en de frequentie waarmee dat gebeurt,
—
de kwaliteitsrapporten, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.,
—
de middelen om controle uit te oefenen op het bereiken van de vereiste ontwerp- en productkwaliteit van de machine en de doeltreffende werking van het kwaliteitssysteem.
2.3. De aangemelde instantie evalueert het kwaliteitssysteem om na te gaan of dit aan de in punt 2.2 bedoelde eisen voldoet.
Onderdelen van het kwaliteitssysteem die overeenkomen met de desbetreffende geharmoniseerde norm, worden geacht te voldoen aan de desbetreffende in punt 2.2 bedoelde eisen.
Ten minste één lid van het beoordelingsteam moet ervaring hebben met het evalueren van de technologie van de machines. De evaluatieprocedure omvat een inspectiebezoek aan de installaties van de fabrikant. Bij de evaluatie verricht het beoordelingsteam een onderzoek naar de technische dossiers als bedoeld in punt 2.1, tweede alinea, derde streepje, waarbij wordt nagegaan of zij voldoen aan de relevante gezondheids- en veiligheidseisen.
De fabrikant of diens gemachtigde wordt van de beslissing in kennis gesteld. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit. Er moet in een beroepsprocedure worden voorzien.
2.4. De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en te zorgen dat het passend en doeltreffend blijft.
De fabrikant of diens gemachtigde brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem nog steeds aan de in punt 2.2, bedoelde eisen voldoet dan wel of een nieuwe evaluatie noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. De kennisgeving bevat de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit.
3. Toezicht onder verantwoordelijkheid van de aangemelde instantie
3.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
3.2. De fabrikant verleent de aangemelde instantie voor inspectiedoeleinden toegang tot de ontwerp-, fabricage-, controle-, test- en opslagruimten en verstrekt haar alle nodige informatie, met name:
```

### eu-machinery-directive-2006-42 p-cc26a72ec76df1a44e5dd6e6 (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-a11d26e2-13c4-4d58-ae64-a22fec451169, lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
—
de documentatie over het kwaliteitssysteem,
—
kwaliteitsrapporten die volgens het aan ontwerpen gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals resultaten van analysen, berekeningen, testen enz.,
—
kwaliteitsrapporten die volgens het aan de fabricage gewijde gedeelte van het kwaliteitssysteem moeten worden opgemaakt, zoals controleverslagen, testgegevens, ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.
3.3. De aangemelde instantie verricht periodieke controles om erop toe te zien dat de fabrikant het kwaliteitssysteem handhaaft en toepast; hij verstrekt een controleverslag aan de fabrikant. De periodieke controles moeten zodanig worden gepland dat na elke periode van drie jaar alle onderdelen zijn gecontroleerd.
3.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken brengen aan de fabrikant. Over de noodzaak en frequentie van dergelijke extra bezoeken beslist de aangemelde instantie op basis van een door haar gehanteerd bezoekcontrolesysteem. Hierbij wordt in het bijzonder gelet op:
—
de resultaten van vorige controlebezoeken,
—
de noodzaak erop toe te zien dat corrigerende maatregelen ook daadwerkelijk worden uitgevoerd,
—
in voorkomend geval, aan de goedkeuring van het systeem verbonden speciale voorwaarden,
—
belangrijke wijzigingen in de productieorganisatie, -maatregelen of -technieken.
Bij die bezoeken kan de aangemelde instantie zo nodig testen verrichten of laten verrichten om zich van de goede werking van het kwaliteitssysteem te vergewissen. Zij verstrekt de fabrikant een verslag van het bezoek en, voorzover van toepassing, een testrapport.
4. De fabrikant of zijn gemachtigde houdt gedurende een periode van tien jaar na de laatste fabricagedatum de volgende gegevens ter beschikking van de nationale autoriteiten:
—
de in punt 2.1 bedoelde documentatie,
```

### eu-machinery-directive-2006-42 p-7363ea3b486eefc7ab840cc3 (cited by lk-2dbccae1-465a-4657-90f2-4c624b1bb0c2, lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
—
de in punt 2.4, derde en vierde alinea, en in de punten 3.3 en 3.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
BIJLAGE XI
Door de lidstaten in acht te nemen minimumcriteria voor de aanmelding van instanties
1. De keuringsinstantie, de directeur ervan en het met de keuring belaste personeel mogen niet de ontwerper, de fabrikant, de leverancier of de installateur zijn van de machines die zij keuren, noch de gemachtigde van een der genoemde personen. Zij mogen bij het ontwerp, de bouw, de verkoop of het onderhoud van deze machines noch rechtstreeks, noch als gemachtigden van de betrokken partijen optreden. Een eventuele uitwisseling van technische informatie tussen fabrikant en keuringsinstantie wordt door deze bepaling niet uitgesloten.
2. De keuringsinstantie en het personeel voeren de keuring met de grootste mate van beroepsintegriteit en technische bekwaamheid uit; zij moeten vrij zijn van elke pressie en beïnvloeding, met name van financiële aard, die hun beoordeling of de uitslagen van hun keuring kan beïnvloeden, inzonderheid van personen of groepen van personen die belang hebben bij de resultaten van de keuring.
3. De keuringsinstantie moet voor iedere categorie machines waarvoor zij is aangemeld, over personeel met toereikende en relevante technische kennis en ervaring beschikken om de beoordeling van de overstemming te kunnen verrichten. Zij moet de nodige middelen hebben om de met de uitvoering van de keuringen verbonden technische en administratieve taken op passende wijze te vervullen; tevens moet zij toegang hebben tot het nodige materieel voor bijzondere keuringen.
4. Het met keuringen belaste personeel moet:
—
een goede technische en beroepsopleiding hebben genoten,
—
een behoorlijke kennis bezitten van de voorschriften betreffende de keuringen die het verricht en voldoende ervaring met deze keuringen hebben,
—
de vereiste bekwaamheid bezitten om op grond van de verrichte keuringen verklaringen, processen-verbaal en rapporten op te stellen.
5. De onafhankelijkheid van het personeel dat met de keuringen is belast, moet zijn gewaarborgd. De bezoldiging van een functionaris mag niet afhangen van het aantal keuringen dat hij verricht, noch van de uitslag van deze keuringen.
6. De keuringsinstantie moet een aansprakelijkheidsverzekering afsluiten, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door de staat wordt gedekt of de keuringen rechtstreeks door de lidstaat worden verricht.
7. Het personeel van de keuringsinstantie is gebonden aan het beroepsgeheim ten aanzien van al hetgeen het bij de uitoefening van zijn taak in het kader van de richtlijn of van de bepalingen van nationaal recht die daaraan uitvoering geven, ter kennis is gekomen (behalve tegenover de ter zake bevoegde overheidsinstanties van de staat waarin de keuringsinstantie haar werkzaamheden uitoefent).
8. De aangemelde instanties nemen deel aan de coördinerende werkzaamheden. Zij nemen ook rechtstreeks deel aan of zijn vertegenwoordigd in het overleg betreffende de Europese normalisatie, of zorgen ervoor dat zij van de toepasselijke normen op de hoogte zijn.
9. De lidstaten kunnen alle maatregelen treffen die zij noodzakelijk achten om ervoor te zorgen dat, wanneer de activiteiten van een aangemelde instantie worden beëindigd, de dossiers van de cliënten van die instantie aan een andere instantie worden overgedragen of ter beschikking worden gesteld van de lidstaat die de instantie heeft aangemeld.
BIJLAGE XII
```

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (context by lk-496dd14b-c212-4673-bf55-097430b2bf25)

```text
Deze verklaring betreft uitsluitend de machine in de toestand waarin zij in de handel is gebracht, met uitsluiting van de later door de eindgebruiker toegevoegde componenten en/of verrichte bewerkingen.
De EG-verklaring van overeenstemming moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de machine, waaronder de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin waarbij uitdrukkelijk wordt verklaard dat de machine voldoet aan alle toepasselijke bepalingen van deze richtlijn en in voorkomend geval een soortgelijke zin om te verklaren dat de machine in overeenstemming is met andere richtlijnen van de Gemeenschap en/of toepasselijke bepalingen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het EG-type-onderzoek als bedoeld in bijlage IX heeft uitgevoerd en het nummer van de verklaring van EG-type-onderzoek;
6.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het in bijlage X bedoelde systeem van volledige kwaliteitsborging heeft goedgekeurd;
7.
in voorkomend geval een verwijzing naar de gehanteerde geharmoniseerde normen als bedoeld in artikel 7, lid 2;
8.
in voorkomend geval de verwijzing naar andere gehanteerde technische normen en specificaties;
9.
plaats en datum van opstelling van de verklaring;
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
2. BEWARING
De fabrikant van de machine of diens gemachtigde bewaart de originele EG-verklaring van overeenstemming tot ten minste tien jaar na de laatste fabricagedatum van de machine.
De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine.
BIJLAGE III
CE-markering
De CE-markering van overeenstemming bestaat uit de letters „CE” in de volgende grafische vorm:
Bij vergroting of verkleining van de CE-markering moeten de verhoudingen van de bovenstaande afbeelding behouden blijven.
De onderdelen van de CE-markering moeten ongeveer dezelfde hoogte hebben, namelijk minimaal 5 mm. Bij machines van geringe grootte mag van deze minimumafmeting worden afgeweken.
De CE-markering moet worden aangebracht in de onmiddellijke nabijheid van de naam van de fabrikant of diens gemachtigde, met gebruikmaking van dezelfde techniek.
Wanneer de volledige kwaliteitsborgingsprocedure als bedoeld in artikel 12, lid 3, onder c), en lid 4, onder b), is toegepast, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie.
BIJLAGE IV
Categorieën machines waarvoor een van de in artikel 12, leden 3 en 4, bedoelde procedures moet worden gevolgd
1. Cirkelzagen (eenbladig en meerbladig), voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
```

### eu-machinery-directive-2006-42 p-6b1fd6ad44b2d4c889616bde (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 22
Comité
1.
De Commissie wordt bijgestaan door een comité, hierna „het comité” genoemd.
2.
Wanneer naar dit lid wordt verwezen, zijn de artikelen 3 en 7 van Besluit 1999/468/EG van toepassing, met inachtneming van artikel 8 van dat besluit.
▼M5
3.
Indien naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 9 ) van toepassing.
▼M6
4.
Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
▼M1 —————
▼B
```

### eu-machinery-directive-2006-42 p-fdab5a15d9427fe6aed3af34 (cited by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 23
Sancties
De lidstaten stellen de regels vast inzake de sancties die van toepassing zijn op overtredingen van de ter uitvoering van deze richtlijn vastgestelde nationale bepalingen en nemen de nodige maatregelen om de toepassing van die sancties te verzekeren. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten delen deze bepalingen uiterlijk op 29 juni 2008 en latere wijzigingen zo spoedig mogelijk aan de Commissie mee.
▼M4 —————
▼B
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-7a2c9e1d-e5a1-4bd7-9c32-a9c7d1b20008)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-925b58c9a4f5ec55f4490f7b (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21
Verspreiding van informatie
De Commissie treft de nodige maatregelen om de nuttige gegevens die op de uitvoering van deze richtlijn betrekking hebben, beschikbaar te stellen.
▼M5
```

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (cited by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 bis
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 26 juli 2019. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 6 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M6
```

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 ter
Toepassing van noodprocedures
1.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld.
2.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (context by lk-88e9bf29-6525-4648-84cf-c01e462e0837)

```text
a)
de technische kenmerken van de machine, met name:
—
de maximale werklast en zo nodig een kopie van het plaatje of de tabel met de werklasten als omschreven in punt 4.3.3, tweede alinea,
—
de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen,
—
zo nodig een omschrijving van de ballast en de manieren om deze aan te brengen;
b)
de inhoud van het onderhoudsboekje voor de machine, indien dit niet met de machine wordt meegeleverd;
c)
de werkwijze die moet worden gevolgd indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;
d)
indien nodig, een beproevingsverslag met details betreffende de statische en dynamische beproevingen die door of voor de fabrikant of diens gemachtigde zijn verricht;
e)
voor machines die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. RISICO DOOR ONVOLDOENDE STABILITEIT
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
```

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (cited by lk-88e9bf29-6525-4648-84cf-c01e462e0837)

```text
5.2. DOORTOCHT
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. BEDIENINGSORGANEN
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. STOPPEN
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. RISICO VAN BRAND
Het vereiste van punt 3.5.2, tweede streepje, is verplicht voor machines die sterk ontvlambare delen bevatten.
Het remsysteem van machines die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. RISICO'S TEN GEVOLGE VAN DE UITSTOOT VAN GASSEN
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES WAARAAN GEVAREN IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines waaraan gevaren in verband met het heffen of hijsen van personen zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. ALGEMEEN
6.1.1. Mechanische sterkte
De drager, alsmede eventuele luiken, moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld. Machines die bestemd zijn voor het heffen van personen of personen en goederen moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
```

### eu-machinery-directive-2006-42 p-bac9f24bd11e80fc2b7a7fd3 (context by lk-88e9bf29-6525-4648-84cf-c01e462e0837)

```text
6.1.2. Controle van de belasting voor machines die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en van het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. BEDIENINGSORGANEN
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor deze bewegingen moeten van het „hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager zelf volledig omsloten is.
6.3. RISICO VOOR PERSONEN IN OF OP DE DRAGER
6.3.1. Risico's in verband met bewegingen van de drager
Machines voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico in verband met het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van machine en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager kan bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. MACHINES DIE VASTE STOPPLAATSEN BEDIENEN
6.4.1. Risico's voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico's in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
De machine moet zodanig zijn ontworpen en gebouwd en, indien nodig, uitgerust zijn met inrichtingen dat ongecontroleerde bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
```

### eu-machinery-directive-2006-42 p-2422a94787778f96309dc223 (context by lk-8e2c7a9b-e8d2-4c71-9a3b-f1e7a9c20007, lk-9a3d8f1c-e8d2-4c71-9a3b-f1e7a9c20008)

```text
Artikel 21 quater
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines
1.
Dit artikel is van toepassing op machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en onderworpen zijn aan de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor een conformiteitsbeoordeling van machines als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 21 ter zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-directive-2006-42 p-81ea19ccfca3ef74e62f5196 (cited by lk-8e2c7a9b-e8d2-4c71-9a3b-f1e7a9c20007, lk-9a3d8f1c-e8d2-4c71-9a3b-f1e7a9c20008, lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009)

```text
Artikel 21 quinquies
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure.
Op de machines waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat ze als „crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 22, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machines in kwestie;
c)
```

### eu-machinery-directive-2006-42 p-e4a803bdc0a3ba67567fef3e (cited by lk-8e2c7a9b-e8d2-4c71-9a3b-f1e7a9c20007, lk-9a3d8f1c-e8d2-4c71-9a3b-f1e7a9c20008, lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009, lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd in overeenstemming met artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines in kwestie te waarborgen;
e)
maatregelen die na het verstrijken of deactiveren van de noodfase voor de interne markt moeten worden genomen met betrekking tot de machines in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om met betrekking tot dergelijke machines op nationaal niveau alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 7 ) en deze richtlijn is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 12 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-directive-2006-42 p-ee33387469d7f72d6af84ebe (cited by lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009, lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
Artikel 21 sexies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines teneinde de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 8 ) bekendgemaakt is in het Publicatieblad van de Europese Unie voor de relevante gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 22, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze richtlijn in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 7 worden machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 21 ter, lid 3, eerste alinea worden de in de handel gebrachte of in bedrijf gestelde machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties vallende machines een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de relevante essentiële gezondheids- en veiligheidseisen die in bijlage I zijn opgenomen, stelt hij de Commissie daarvan in kennis door een gedetailleerde toelichting in te dienen. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;
b)
specifiek voor kermissen en/of amusementsparken bestemd materieel;
c)
machines die speciaal zijn ontworpen of in bedrijf zijn gesteld voor nucleaire doeleinden en waarvan een defect uitstoot van radioactiviteit tot gevolg kan hebben;
d)
wapens, met inbegrip van vuurwapens;
e)
de volgende vervoermiddelen:
▼M3
—
landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,
▼B
—
motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
voertuigen die vallen onder Richtlijn 2002/24/EG van het Europees Parlement en de Raad van 18 maart 2002 betreffende de goedkeuring van twee- of driewielige motorvoertuigen ( 2 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden, en
```

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (cited by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
vervoermiddelen voor het vervoer door de lucht, over het water en over spoornetten met uitzondering van daarop aangebrachte machines;
f)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen en/of eenheden zijn geïnstalleerd;
g)
machines die specifiek voor militaire of politiële doeleinden zijn ontworpen en geproduceerd;
h)
machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;
i)
mijnliften;
j)
machines voor het verplaatsen van kunstenaars tijdens een optreden;
k)
elektrische en elektronische apparatuur binnen volgende gebieden, voorzover deze vallen onder Richtlijn 73/23/EEG van de Raad van 19 februari 1973 betreffende de onderlinge aanpassing van de wettelijke voorschriften der lidstaten inzake elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen ( 3 ):
—
huishoudelijke apparaten die voor privégebruik zijn bestemd,
—
audio- en videoapparatuur,
—
apparatuur die wordt gebruikt in de informatietechnologie,
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-a7c3d9b2-e5a1-4bd7-9c32-a9c7d1b20002)

```text
—
gewone kantoormachines,
—
schakelmaterieel en besturingsapparatuur voor laagspanning,
—
elektromotoren;
l)
de volgende hoogspanningsinstallaties:
—
schakelmaterieel en besturingsapparatuur,
—
transformators.
```

### eu-machinery-directive-2006-42 p-99340c5c71b046da9c50a10e (context by lk-aae3493f-de40-4110-95dc-2a34796fd10b)

```text
Concordantietabel ( 12 )
Richtlijn 98/37/EG
Deze richtlijn
```

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (context by lk-b186acee-3c83-4a14-9cee-704d07be2b28)

```text
in voorkomend geval, afschriften van de EG-verklaring van overeenstemming van de machine of van overige in de machine ingebouwde producten;
—
een afschrift van de EG-verklaring van overeenstemming;
b)
in geval van serieproductie, de interne bepalingen die zullen worden toegepast ter waarborging dat de machines in overeenstemming blijven met de bepalingen van deze richtlijn.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de gehele machine om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
2. Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten.
Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld.
Het technische dossier behoeft geen gedetailleerde tekeningen of andere specifieke informatie over de voor de fabricage van de machines gebruikte onderdelen te bevatten, behalve indien kennis daarvan voor de controle van de overeenstemming met de essentiële gezondheids- en veiligheidseisen onontbeerlijk is.
3. Het niet-overleggen van het technische dossier na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de overeenstemming van de in dit technische dossier bedoelde machine met de essentiële gezondheids- en veiligheidseisen van deze richtlijn.
B. Relevante technische documenten voor niet voltooide machines
Dit deel beschrijft de procedure voor het samenstellen van de relevante technische documenten. Deze documenten moeten aantonen welke eisen van de richtlijn zijn toegepast en vervuld. Deze documenten moeten inzicht verschaffen in het ontwerp, de fabricage en de werking van de niet voltooide machine, voorzover dat nodig is voor de beoordeling van de overeenstemming met de toepasselijke essentiële gezondheids- en veiligheidseisen. Deze documenten moeten worden opgesteld in één van de officiële Gemeenschapstalen.
Het dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
het overzichtsplan van de niet voltooide machine, alsmede de tekeningen van de besturingsschakelingen,
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, certificaten enz., aan de hand waarvan kan worden nagegaan of de niet voltooide machine aan de toegepaste essentiële gezondheids- en veiligheidseisen voldoet,
—
```

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (cited by lk-b186acee-3c83-4a14-9cee-704d07be2b28)

```text
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
de essentiële gezondheids- en veiligheidseisen van deze richtlijn die van toepassing en vervuld zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's,
iii)
de normen en overige toegepaste technische specificaties die zijn toegepast, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen,
iv)
technische verslagen met de resultaten van de proeven die door de fabrikant dan wel een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht,
v)
kopie van de montagehandleiding van de niet voltooide machine;
b)
in geval van serieproductie, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden.
Het niet-overleggen van de betrokken technische documenten na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de verklaarde overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen.
BIJLAGE VIII
Beoordeling van de overeenstemming met interne controle van de bouw van een machine
1. Deze bijlage beschrijft de procedure volgens welke de fabrikant of diens gemachtigde die de in de punten 2 en 3 bedoelde verplichtingen moet nakomen, garandeert en verklaart dat de betrokken machine aan de desbetreffende eisen van deze richtlijn voldoet.
2. Voor ieder van de serie in kwestie representatief type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder a samen.
```

### eu-machinery-directive-2006-42 p-c0f1c0b18d7e0fccc0a93353 (context by lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
Artikel 21 septies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor machines die zijn opgenomen in de in artikel 21 ter, lid 1, van deze richtlijn bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling.
▼B
```

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 17
Niet-conforme markering
1.
De lidstaten beschouwen als een niet-conforme markering:
a)
het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,
b)
het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,
c)
het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is.
2.
Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen.
3.
Indien het gebrek aan overeenstemming blijft bestaan, treft de lidstaat de nodige maatregelen om het in de handel brengen van het betrokken product te beperken of te verbieden dan wel zeker te stellen dat dit uit de handel wordt genomen, volgens de procedure van artikel 11.
```

### eu-machinery-directive-2006-42 p-7fe620f9391f7db728309a22 (cited by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 18
Vertrouwelijkheid
1.
Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie. Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen.
2.
Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet.
3.
De beslissingen die de lidstaten en de Commissie overeenkomstig de artikelen 9 en 11 nemen, moeten openbaar worden gemaakt.
```

### eu-machinery-directive-2006-42 p-64850fc8a99dccfefedcfcde (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 19
Samenwerking tussen de lidstaten
1.
De lidstaten nemen passende maatregelen om te waarborgen dat de in artikel 4, lid 3, bedoelde bevoegde autoriteiten met elkaar en met de Commissie samenwerken en de informatie uitwisselen die nodig is voor de eenvormige toepassing van deze richtlijn.
2.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de bevoegde instanties die verantwoordelijk zijn voor het markttoezicht teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
```

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (context by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
Artikel 13
Procedure voor niet voltooide machines
1.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:
a)
de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;
b)
de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;
c)
een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld.
2.
De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine.
```

### eu-machinery-directive-2006-42 p-b74e077bb31d691715595e41 (cited by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
Artikel 14
Aangemelde instanties
1.
De lidstaten delen de Commissie en de andere lidstaten mee welke instanties zij hebben belast met de in artikel 12, leden 3 en 4, bedoelde beoordeling van de overeenstemming met het oog op het in de handel brengen, voor welke specifieke overeenstemmingsbeoordelingsprocedures en categorieën machines deze instanties zijn aangewezen en welk identificatienummer de Commissie vooraf aan deze instanties heeft toegekend. De lidstaten stellen de Commissie en de overige lidstaten in kennis van eventuele latere wijzigingen.
2.
De lidstaten zorgen ervoor dat de aangemelde instanties regelmatig worden gecontroleerd om te zien of zij te allen tijde voldoen aan de criteria van bijlage XI. De aangemelde instanties verstrekken desgevraagd alle relevante informatie, inclusief begrotingsdocumenten, zodat de lidstaten ervoor kunnen zorgen dat de voorschriften van bijlage XI worden nageleefd.
3.
De lidstaten moeten bij de beoordeling van de aan te melden en de reeds aangemelde instanties de in bijlage XI opgenomen criteria hanteren.
4.
De Commissie maakt een lijst van aangemelde instanties met hun identificatienummer en de taken waarvoor zij zijn aangemeld ter informatie in het Publicatieblad van de Europese Unie bekend. Zij zorgt voor de bijwerking van deze lijst.
5.
De instanties die voldoen aan de in de toepasselijke geharmoniseerde normen opgenomen beoordelingscriteria, waarvan de referenties in het Publicatieblad van de Europese Unie worden bekendgemaakt, worden geacht aan de toepasselijke criteria te voldoen.
6.
Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant. Indien de verklaring of goedkeuring wordt opgeschort of ingetrokken of beperkt, of indien de bevoegde autoriteit moet optreden, stelt de aangemelde instantie de bevoegde autoriteit daarvan overeenkomstig artikel 4 in kennis. De lidstaat verwittigt vervolgens onmiddellijk de overige lidstaten en de Commissie. Er moet in een beroepsprocedure worden voorzien.
7.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de autoriteiten die verantwoordelijk zijn voor het aanstellen, aanmelden en controleren van de aangemelde instanties in de lidstaten, en de aangemelde instanties, teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
8.
Een lidstaat die een instantie heeft aangemeld, maakt de aanmelding onmiddellijk ongedaan, indien hij vaststelt:
a)
hetzij dat de instantie niet meer aan de in bijlage XI bedoelde criteria beantwoordt,
```

### eu-machinery-directive-2006-42 p-9ae7cf83d1d3ed6af6cb6683 (context by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
b)
hetzij dat de instantie ernstig tekortschiet bij de uitvoering van haar taken.
Hij stelt de Commissie en de andere lidstaten daarvan onmiddellijk in kennis.
```

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (context by lk-fce67f7f-e3ec-445a-93da-0a37a64fc7c9)

```text
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2. Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3. Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4. Lintzagen van het volgende type, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
5. Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6. Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7. Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8. Draagbare kettingzaagmachines voor houtbewerking.
9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10. Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11. Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12. Machines voor ondergrondse werkzaamheden van de volgende typen:
12.1.
locomotieven en remwagens;
12.2.
```

