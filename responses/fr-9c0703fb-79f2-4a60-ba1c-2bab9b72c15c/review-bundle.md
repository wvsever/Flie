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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f

- inputSha256: `82e1e1a65b1540dbd9886d18ca4ed8de1aeb0f408286bc9024c7fbc1fe9f71fe`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context), flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (cited), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f","kind":"obligation","title":"Fuel storage protection and inaccessible pipe containment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-708dcd5c53bb0456b9209ea1","versionStart":"2009-03-01","quote":"De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput."}],"actor":{"text":"Party responsible for fuel storage installation in scope of chapter 6.5","evidenceIds":["e1"]},"action":{"text":"Protect storage from mechanical damage and deterioration; keep piping and accessories leak-tight; place inaccessible pipes in fuel-tight channel or pipe sloping to accessible collection pit.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26

- inputSha256: `1b211531ad890715a928f94e30a2a43d272ce5a42ad2168b30adeeb9267817b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ba729b31cbce6eb359a17988 (context), flemish-vlarem-ii-1995/p-71a5cd3ca7099c51655d3138 (cited), flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26","kind":"prohibition","title":"Atmospheric pressure wood impregnation restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a5cd3ca7099c51655d3138","versionStart":"2009-09-07","quote":"Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden."}],"actor":{"text":"Party using carbolineum or creosote as wood preservative","evidenceIds":["e1"]},"action":{"text":"Do not soak or dip at atmospheric pressure.","evidenceIds":["e1"]},"conditions":[{"text":"Use of carbolineum or creosote as wood preservative.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03

- inputSha256: `4e858454dc36fa38c59b604e04054e66c325bc67b3e3c928656d453fc302cd02`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (context), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (cited), flemish-vlarem-ii-1995/p-32476da2d24a6789c56f3572 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03","kind":"reference","title":"Archived cathodic protection electrical separation guidance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71ab20279cc1ddbee380faa6","quote":"Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies."}],"actor":{"text":"Party designing cathodic protection","evidenceIds":["e1"]},"action":{"text":"The object is normally electrically separated from conductive structures excluded from protection, including the examples in the text.","evidenceIds":["e1"]},"conditions":[{"text":"Technical guidance; normal practice wording, not universal absolute prohibition.","evidenceIds":["e1"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-71ca146c-b2fa-4d7f-8918-9f212466083d

- inputSha256: `f6cde13aa18054c589ba9961c6a2cc68f2c05b8ad0b93963a824e1653f0736dc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","kind":"obligation","title":"VLAREM archived geotechnical boring execution and backfilling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven."}],"actor":{"text":"Drilling company carrying out geotechnical borings.","evidenceIds":["e1"]},"action":{"text":"Advance the casing continuously with the drilling tool never more than 0.5 m below it, keep the borehole water level about equal to groundwater when drilling in sand, and seal and backfill each boring bottom-up immediately after the test.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Water-level rule applies when drilling in sand below the groundwater table; with artesian groundwater the level must be set sufficiently higher.","evidenceIds":["e2"]}],"exceptions":[{"text":"Borings need not all be sealed where the contract documents say otherwise, specifying which ones.","evidenceIds":["e3"]}],"timing":[{"text":"Backfill immediately after the test, during withdrawal of the casing.","evidenceIds":["e4"]}],"quantities":[{"text":"Drilling tool never more than 0.5 m below the casing.","evidenceIds":["e1"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-7275746f-5db5-4080-bd8b-5c69d900fcef

- inputSha256: `2aaa158c93c02c8120435b981959eabca5c2131be7345e0df83a8aa396cd0999`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7275746f-5db5-4080-bd8b-5c69d900fcef","kind":"amendment","title":"VLAREM archived abandoned groundwater wells backfilled only by recognised drilling company","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"\"Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL.\""},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019)"}],"actor":{"text":"Owner or operator of an abandoned groundwater well.","evidenceIds":["e1"]},"action":{"text":"Amendment note: annex 5.53.1, chapter 2, 2.3, was changed so that abandoned groundwater wells may only be backfilled by a drilling company recognised under VLAREL discipline article 6, 7°, a).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Unless the activity is excluded from the scope of a drilling company under VLAREL article 6, 7°, a).","evidenceIds":["e1"]}],"timing":[{"text":"Backfilling restriction from 1 January 2015; amendment in force on 1 October 2019 according to the note.","evidenceIds":["e1","e2"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","This is an editorial amendment note inside the archived consolidation; the amended chapter 2 text itself was not read in this batch.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a

- inputSha256: `3f1ec4eddcc27d941fbc212c9f326cb471e27164ac3881f1fb676505907587fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (context), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (cited), flemish-vlarem-ii-1995/p-abe1c419dcdd3e2b1f23129a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a","kind":"obligation","title":"Municipal individual wastewater pretreatment condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-739215dc2830ba007c77a3a4","versionStart":"2010-03-05","quote":"§ 2. In het centrale gebied of het collectief geoptimaliseerde buitengebied wordt het huishoudelijk afvalwater bij voorkeur rechtstreeks geloosd in de openbare riolering. Indien de afwateringssituatie of de aard van de toegepaste zuiveringstechnologie dit vereist, kan door het gemeentebestuur opgelegd worden dat het afvalwater via een individuele voorbehandelingsinstallatie moet worden geleid alvorens te lozen in de openbare riolering."}],"actor":{"text":"Party discharging household wastewater in central or collectively optimised outlying area","evidenceIds":["e1"]},"action":{"text":"Prefer direct discharge to public sewer; municipality may require individual pretreatment before sewer discharge where drainage or treatment technology requires it.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17

- inputSha256: `ee2c99bc7a1783630216d13615e512a503e18fafc89c23e5b1ab66a7519b7409`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (context), flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (cited), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17","kind":"obligation","title":"Compost operation diary","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77429acdab900d1a1e5f00cd","versionStart":"2009-03-01","quote":"De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten."}],"actor":{"text":"Composting facility operator","evidenceIds":["e1"]},"action":{"text":"Keep a compost diary recording temperature measurements and turning and harvesting dates.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-77af8bae-1566-44b4-b304-d689b8d51c01

- inputSha256: `5483048774cf22199d6c936a6e7864ab23d9fd47b77e8b0546945d2014b085b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995/p-77af8bae1566e4b42304d689 (cited), flemish-vlarem-ii-1995/p-53fc571570c220c1f8f84a0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77af8bae-1566-44b4-b304-d689b8d51c01","kind":"obligation","title":"Noise prevention for halls","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77af8bae1566e4b42304d689","quote":"Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren."}],"actor":{"text":"Operator of hall within article 5.32.3.9 scope","evidenceIds":["e1"]},"action":{"text":"Take measures to prevent noise from the hall disturbing neighbours.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to chapter 4.5.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15

- inputSha256: `f2220499c4fc289b80d5020f881f2df5f40959b106e42525fb7a1e34603fb3c8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c4674998e6944cee176d40a0 (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (cited), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15","kind":"prohibition","title":"High-speed mechanical tools and pressure cleaning on asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-783ef937ceb5564dc2b2c54b","versionStart":"2009-03-01","quote":"§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden."}],"actor":{"text":"Party processing, cutting, cleaning or removing asbestos-containing materials or coated substrates","evidenceIds":["e1"]},"action":{"text":"Do not use the specified high-speed mechanical tools, high-pressure water cleaners or air compressors for the listed asbestos work.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately."]}
```

## lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29

- inputSha256: `28dd1cefd02a2fa6283dda1c367030f634024b7c0867364e47ba112967cf2939`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-702c0552d8fcfc3f14a01661 (context), flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (cited), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29","kind":"prohibition","title":"Household wastewater discharge composition restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld is de lozing van huishoudelijk afvalwater gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied toegelaten onder de volgende algemene voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"1° het geloosde afvalwater mag noch textielvezels, noch verpakkingsmateriaal in plastiek, noch vaste huishoudelijke afvalstoffen van organische of niet organische aard bevatten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"2° het geloosde afvalwater mag niet bevatten :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"a) minerale oliën, ontvlambare stoffen en vluchtige solventen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"b) andere stoffen extraheerbaar met petroleumether, met een gehalte van hoger dan 0,5 g/l;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"c) andere stoffen die het rioleringswater giftig of gevaarlijk kunnen maken."}],"actor":{"text":"Party discharging household wastewater within the stated zoning scope","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Exclude the specified solid wastes, oils, flammable substances, volatile solvents and substances making sewer water toxic or dangerous.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Municipality with final zoning plan; central area or collectively optimised outlying area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"Other petroleum-ether-extractable substances above 0.5 g/l are prohibited.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5a1087e678330f8392145bde (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 5bis.19.8.4.5.10. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-708dcd5c53bb0456b9209ea1 (cited by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.2. (vanaf 2009-03-01)
De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-ba729b31cbce6eb359a17988 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 4. Maatregelen zijn getroffen om het vallen van ongewenste voorwerpen of stoffen in de kuipen te voorkomen. Een dichte afdekking of gelijkwaardig alternatief voorkomt de verspreiding uit de drenkinstallatie van gevaarlijke, giftige en onwelriekende dampen.
```

### flemish-vlarem-ii-1995 p-71a5cd3ca7099c51655d3138 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.2.3. (vanaf 2009-09-07)
Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden.
```

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.3.5 (vanaf 2009-09-07)
Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen.
BIJLAGE 5.17.12. (vanaf 2009-09-07)
De emissies van vluchtige organische stoffen van op- en overslagactiviteiten worden met een van de volgende methoden berekend :
1° diffuse emissies en emissies bij op- en overslag, Handboek emissiefactoren. Rapportagereeks Milieumonitor, nummer 14 (van der Auweraert, Schuttinga, maart 2004);
2° de publicaties van het American Petroleum Institute of van de Environmental Protection Agency van de Verenigde Staten, waarnaar verwezen wordt in de publicatie, vermeld in 1°;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Als een recentere versie van de publicaties vermeld in 1° en 2°, beschikbaar is, wordt die versie gehanteerd vanaf het jaar dat volgt op het jaar van de publicatie.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (cited by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-32476da2d24a6789c56f3572 (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie.
3 .3. ONTWERP EN UITVOERING VAN HET KATHODISCH BESCHERMINGSSYSTEEM
3.3.1. Algemeen
Algemeen kunnen twee courante soorten kathodische beschermingssystemen worden onderscheiden:
- kathodische bescherming door galvanische anoden (zie 3.3.2);
- kathodische bescherming met een uitwendige stroombron (zie 3.3.3).
De keuze tussen beide typen wordt onder andere bepaald door ecomische overwegingen, onderhoud, aanwezigheid van zwerfstromen, benodigde beschermstroom, aanwezigheid van meer dan één te beschermen ondergrondse constructie, geometrie van de situatie, etc. Algemeen is kathodische bescherming met behulp van galvanische anoden normaliter slechts aangewezen: bij gronden met een resistiviteit lager dan 3.000 ohm.cm (soms 5.000 ohm.cm) ; indien slechts relatief kleine beschermingsstromen moeten geleverd worden; en bij afwezigheid van zwerf stromen. In andere gevallen is een kathodische bescherming met opgedrukte stroom (uitwendige stroombron) veelal aangewezen.
Naast bovenstaande KB technieken is het in bijzondere gevallen soms mogelijk een afdoende kathodische bescherming te bekomen door een derde techniek, nl. het zgn. draineren van zwerfstromen.
Het ontwerp en de dimensionering van gelijk welk kost-effectief en degelijk functionerend KB systeem is een vrij specialistische aangelegenheid die de gepaste ervaring en opleiding vereist. Het ontwerp van het KB systeem zal o.m. gebaseerd zijn op volgende gegevens:
- bodemcorrosiviteit (o.m. resistiviteit, pH, anaëroob milieu);
- aard en toestand van de uitwendige tankbekleding;
- eventuele zwerfstroominvloed;
- beschermstrocm nodig voor het bereiken van de gestelde potentiaalwaarden.
De benodigde beschermingsstroom variëert eveneens als functie van diverse van de hierboven genoemde parameters, o.m. de aard en toestand van de uitwendige tankbekleding. Enkele bruikbare richtwaarden voor typische beschermingsstroom-dichtheden bij diverse types bekleding zijn:
- Asfaltbitumen (nieuw) : 10 à 100 microampere/m2 (< 1 mA/m2)
- Polyethyleen: 1 à 10 microampere/ m2 (< 0,1 mA/m2)
- Butylrubber: 50 à 100 microampere /m2
- Epoxyharsen: variabel, doch meestal hoger dan de bovenstaande waarden.
Voornoemde waarden zijn benaderend en sterk afhankelijk van allerlei andere factoren, met name o.m. van de eventuele aanwezigheid van beschadigingen ontstaan bij het leggen, de bodemsoort, enz. Voor een beschadigde bekleding bedraagt de dichtheid van de nodige beschermingsstroom vaak meer dan 10 mA/m2 (voor onbeklede metalen is dit vaak in de buurt van 30 à 50 mA/m2).
3.3.2. Galvanische anoden
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-71ca146c-b2fa-4d7f-8918-9f212466083d)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-71ca146c-b2fa-4d7f-8918-9f212466083d)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-71ca146c-b2fa-4d7f-8918-9f212466083d, lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-78dd78e358667572e7ffe1e0 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld is de lozing van huishoudelijk afvalwater gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied toegelaten onder de volgende algemene voorwaarden :
1° het geloosde afvalwater mag noch textielvezels, noch verpakkingsmateriaal in plastiek, noch vaste huishoudelijke afvalstoffen van organische of niet organische aard bevatten.
2° het geloosde afvalwater mag niet bevatten :
a) minerale oliën, ontvlambare stoffen en vluchtige solventen;
b) andere stoffen extraheerbaar met petroleumether, met een gehalte van hoger dan 0,5 g/l;
c) andere stoffen die het rioleringswater giftig of gevaarlijk kunnen maken.
```

### flemish-vlarem-ii-1995 p-739215dc2830ba007c77a3a4 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 2. In het centrale gebied of het collectief geoptimaliseerde buitengebied wordt het huishoudelijk afvalwater bij voorkeur rechtstreeks geloosd in de openbare riolering. Indien de afwateringssituatie of de aard van de toegepaste zuiveringstechnologie dit vereist, kan door het gemeentebestuur opgelegd worden dat het afvalwater via een individuele voorbehandelingsinstallatie moet worden geleid alvorens te lozen in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-abe1c419dcdd3e2b1f23129a (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a)

```text
ART. 4.2.8.4.1. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (context by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (cited by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-77af8bae1566e4b42304d689 (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.3.9. (vanaf )
Maatregelen tegen lawaai
Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren.
```

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c4674998e6944cee176d40a0 (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (cited by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-702c0552d8fcfc3f14a01661 (context by lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.2.8.2.1. (vanaf 2010-03-05)
```

