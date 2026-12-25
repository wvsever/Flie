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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 }
]
```

## lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b

- inputSha256: `274cd5d29adf17f5be816f88447f9a5be45d1ca023fa8665741a4724a31e018a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 3 (geotechnical borings for ground-stability investigation, version from 1 October 2019): when drilling in sand below the groundwater level, the water level in the borehole is kept about equal to the groundwater level to prevent soil rising in the casing; where artesian groundwater occurs, it is set sufficiently higher than the groundwater level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Keeps the water level in the borehole about equal to the groundwater level to prevent soil rising in the casing; where artesian groundwater occurs, sets the water level in the borehole sufficiently higher than the groundwater level.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]},{"text":"Only when drilling in sand below the groundwater level; the higher level applies where artesian groundwater occurs.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The text does not quantify 'ongeveer gelijk' or 'voldoende hoger'.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 3 (borehole water level when drilling in sand below the groundwater level). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 3 (borehole water level when drilling in sand below the groundwater level)."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000093

- inputSha256: `a3782b09932788a4be052a36c9e81daf6d8e2e71656421c92c4e02ad4c410e3f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cb3965d2587a8cf8956257ce (context), flemish-vlarem-ii-1995/p-8d8861b4192ed970de25f680 (cited), flemish-vlarem-ii-1995/p-18cca76a7c99a674a506c81a (context), flemish-vlarem-ii-1995/p-ec718c9d382f09908aa7bc09 (context), flemish-vlarem-ii-1995/p-04e964ed44b76d1633b1ccc7 (cited), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (context), flemish-vlarem-ii-1995/p-36df91771ce7a484b7fbf967 (context), flemish-vlarem-ii-1995/p-c22bfef0fdf44b7b2bc28810 (cited), flemish-vlarem-ii-1995/p-a42ae3e5363947e3a22ed46e (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5e59bf2a03207531bb665cd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bd9af1cbf3fc370db79d4971 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-901b41f6b84edeb491439480 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-812219583f2428af58a8c13f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d064603e84b9553288ef3c5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e467cd7d429f6aad763c78b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000093","kind":"obligation","title":"VLAREM II art. 5.16.7.2 (section 5.16.7: natural-gas dispensing units not accessible to the public, 'home compressors', up to 20 Nm³/hour, subrubric 16.9, c)): the unit is installed so that it causes no nuisance to the gas supplier or other gas users, no damage to the indoor pipe, no adverse effect on other connected appliances, no noise or vibration in the indoor pipe, and has an inlet-side device that switches off and locks it on low upstream pressure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d8861b4192ed970de25f680","quote":"De aflevereenheid moet zo zijn geïn­stalleerd dat:\n1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;\n2° geen schade aan de binnenleiding wordt veroor­zaakt;\n3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;\n4° geen geluiden of trillingen in de binnenleiding ont­staan.\n5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04e964ed44b76d1633b1ccc7","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c22bfef0fdf44b7b2bc28810","quote":"[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden (\"home compressors\") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"niet voor publiek toegankelijke aardgasaflevereenheden (\"homecompressors\") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-bd9af1cbf3fc370db79d4971","versionStart":"2026-12-12","quote":"2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d064603e84b9553288ef3c5","quote":"5.16.7.2. (... - ...)"}],"actor":{"text":"Operator of a natural-gas dispensing unit (home compressor) that is not accessible to the public, classified in subrubric 16.9, c). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Install the dispensing unit so that: 1° it causes no nuisance to the gas supply company or other users of natural gas; 2° it causes no damage to the indoor pipe (binnenleiding); 3° the proper working of other appliances connected to the indoor pipe is not adversely affected; 4° no noise or vibrations arise in the indoor pipe; 5° it is fitted on the inlet side with a device that automatically switches off and locks the unit as soon as the pressure in the pipe section upstream of the unit falls below an acceptable minimum.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.7 applies to the installations classified in subrubric 16.9, c) (art. 5.16.7.1): natural-gas dispensing units not accessible to the public ('home compressors') with a total capacity of up to and including 20 Nm³/hour intake-side flow (section heading as replaced from 4 October 2014; annex 1, version from 3 November 2026).","evidenceIds":["e2","e3","e4"]},{"text":"A natural-gas dispensing unit (home compressor) is defined as a slow-filling installation for supplying motor vehicles with compressed natural gas or biogas upgraded to natural-gas quality, without gas storage, consisting of one compressor and one or more dispensing hoses (art. 1.1.2, definitions for chapter 5.16).","evidenceIds":["e5"]}],"timing":[{"text":"The archived Codex lists art. 5.16.7.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]},{"text":"Point 5° carries the annotation that it was inserted by the Flemish government decree of 19 January 1999, art. 148, in force from 1 May 1999. The other points carry no date.","evidenceIds":["e1"]}],"quantities":[{"text":"Capacity: up to and including 20 Nm³/hour intake-side flow (subrubric 16.9, c)).","evidenceIds":["e3","e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.7.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Public natural-gas stations and other installations of subrubrics 16.9, d) and e) are outside section 5.16.7; the archived table of contents places them in section 5.16.8, which was not read for this record.","The 'acceptable minimum' pressure of point 5° is not quantified in the article. The other articles of section 5.16.7 (arts. 5.16.7.3 to 5.16.7.9) are not covered by this record.","LR5 improvement 2026-12-25: actor and condition limited to section 5.16.7 (subrubric 16.9, c), home compressors up to 20 Nm³/hour), the five points listed separately, the definition and the dating of point 5° added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.16.7.2 no start date ('(... - ...)'). Point 5° is annotated as inserted from 1 May 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f

- inputSha256: `4cce266d18947240946ba71f9cb188289bb6862603432530a895bf054417c9f5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context), flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (cited), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f","kind":"obligation","title":"VLAREM II art. 6.5.1.2 (chapter 6.5: private storage installations whose heating-oil tank holds less than 5,000 kg and that serve the heating of a building used mainly as a dwelling, version from 1 March 2009): the storage installation is protected against mechanical damage and any deterioration, including corrosion; pipes, couplings, taps and fittings are kept leak-tight at all times; inaccessible pipes are laid in a fuel-tight trough or pipe that slopes to an accessible collection pit","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-708dcd5c53bb0456b9209ea1","versionStart":"2009-03-01","quote":"De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Whoever is responsible for a private heating-oil storage installation within chapter 6.5 (art. 6.5.1.1). The article is worded passively and does not name the responsible person.","evidenceIds":["e1","e2"]},"action":{"text":"Protects the storage installation against mechanical damage and any form of deterioration, including corrosion; keeps pipes, couplings, taps and fittings leak-tight at all times; lays inaccessible pipes in a fuel-tight trough or pipe that slopes to an accessible collection pit.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg; the storage installation is the whole of the fixed tank(s), the overfill protection, the pipes, any bund and leak-detection system and all fittings up to the combustion installation, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1, version from 1 January 2025).","evidenceIds":["e2","e3"]},{"text":"Negative case: on this text a fuel tank for plant or vehicles, a heating-oil tank of 5,000 kg or more, or one that does not serve the heating of a building used mainly as a dwelling is not within chapter 6.5; other VLAREM II chapters that may govern such storage were not researched here.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of arts. 6.5.1.1 and 6.5.1.2. The authentic Belgian Official Gazette text was not checked.","The three sentences of art. 6.5.1.2 (protection, leak-tightness, containment of inaccessible pipes) share one actor, one installation and the same unconditional trigger and have no condition, exception or deadline of their own, so they are kept as one record.","LR5 improvement 2026-12-25: title, actor and a condition now state the chapter 6.5 scope of art. 6.5.1.1 (private heating-oil tank under 5,000 kg serving the heating of a building used mainly as a dwelling), with a negative case; transitional rules for existing tanks (section 6.5.7) were not checked against this article.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26

- inputSha256: `082b0c7d6916743e05f096b89fa1c3ea0b8edca1f2d6fe1d70471c4f0b0493ae`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ba729b31cbce6eb359a17988 (context), flemish-vlarem-ii-1995/p-71a5cd3ca7099c51655d3138 (cited), flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context), flemish-vlarem-ii-1995/p-04e964ed44b76d1633b1ccc7 (context), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (cited), flemish-vlarem-ii-1995/p-ee3b80a37c4f180be215d694 (context), flemish-vlarem-ii-1995/p-8a87e0241849467e448025d1 (context), flemish-vlarem-ii-1995/p-0e0912bfc8d1741787f1c3f8 (cited), flemish-vlarem-ii-1995/p-578a328530a4fb7c2e73f333 (context), flemish-vlarem-ii-1995/p-45b46d5a85ac988b6f72dd25 (context), flemish-vlarem-ii-1995/p-2c3d182c7d48797db010244a (cited), flemish-vlarem-ii-1995/p-a6e75c48388c77d26a7cede4 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-edef6a60f6b88f6b416fff8a (context), flemish-vlarem-ii-1995/p-96140621710067d00ca0a8dd (cited), flemish-vlarem-ii-1995/p-262808132d8c877f99e19a36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26","kind":"prohibition","title":"VLAREM II art. 5.19.2.2.3 (Part 5, chapter 5.19 wood, subsection 5.19.2.2: wood-impregnation installations of classified installations that treat by immersion in liquids at atmospheric pressure, version from 7 September 2009): when carbolineum or creosote is used as wood preservative, soaking or dipping at atmospheric pressure is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a5cd3ca7099c51655d3138","versionStart":"2009-09-07","quote":"Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-929c3aa338d66ace8bd0ab40","quote":"De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e0912bfc8d1741787f1c3f8","quote":"Subafdeling 5.19.2.2. Indompeling in vloeistoffen bij atmosferische druk"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e0912bfc8d1741787f1c3f8","quote":"HOOFDSTUK 5.19. HOUT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2c3d182c7d48797db010244a","versionStart":"2012-03-31","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96140621710067d00ca0a8dd","quote":"DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Operator of a classified installation with a wood-impregnation installation that treats wood by immersion in liquids at atmospheric pressure (subsection 5.19.2.2, art. 5.19.2.2.1).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Does not soak or dip wood at atmospheric pressure when carbolineum or creosote is used as wood preservative.","evidenceIds":["e1"]},"conditions":[{"text":"Use of carbolineum or creosote as wood preservative.","evidenceIds":["e1"]},{"text":"Subsection 5.19.2.2 applies to wood-impregnation installations whose treatment consists of immersion in liquids at atmospheric pressure (art. 5.19.2.2.1); it is part of chapter 5.19 (wood), whose general section 5.19.1 applies to installations of rubric 19 (art. 5.19.1.1, § 1).","evidenceIds":["e2","e3","e4","e5"]},{"text":"Part 5 sets sectoral environmental conditions for classified installations; Parts 3, 4 and 5 apply to classified installations or activities (art. 3.1.1, § 1). Negative case: on this text, dipping wood in creosote outside a classified installation, for example by hand on a construction site, is not governed by this article; other rules that may restrict it were not researched.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 5.19.2.2.3. The authentic Belgian Official Gazette text was not checked.","Related rule, not stated here: art. 5.19.2.1.2 (subsection 5.19.2.1, common provisions for the chemical treatment of wood, version from 3 September 2022) requires, when creosote oil is used as wood preservative, preventive measures limiting emissions to a level not higher than with WEI type C (creosote class C under EN 13991), substantiated by a report of a recognised MER expert in the air discipline kept available for the supervising authority.","EU and federal product rules on creosote (biocidal products, REACH restrictions) are not archived here and were not researched; whether creosote may be used at all is unknown from this record.","LR5 improvement 2026-12-25: title, actor and conditions now state the subsection 5.19.2.2 scope (art. 5.19.2.2.1) and the Part 5 classified-installation scope (art. 3.1.1, § 1), with a negative case; art. 5.19.2.1.2 is named as a related rule.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-71ca146c-b2fa-4d7f-8918-9f212466083d

- inputSha256: `06f2cfd0f0cc3f2fbc7e734882fb7a6a6f30f37e82ff7dd37cafd9dc755877fb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","kind":"obligation","title":"VLAREM archived geotechnical boring execution and backfilling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven."}],"actor":{"text":"Drilling company carrying out geotechnical borings.","evidenceIds":["e1"]},"action":{"text":"Advance the casing continuously with the drilling tool never more than 0.5 m below it, keep the borehole water level about equal to groundwater when drilling in sand, and seal and backfill each boring bottom-up immediately after the test.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Water-level rule applies when drilling in sand below the groundwater table; with artesian groundwater the level must be set sufficiently higher.","evidenceIds":["e2"]}],"exceptions":[{"text":"Borings need not all be sealed where the contract documents say otherwise, specifying which ones.","evidenceIds":["e3"]}],"timing":[{"text":"Backfill immediately after the test, during withdrawal of the casing.","evidenceIds":["e4"]}],"quantities":[{"text":"Drilling tool never more than 0.5 m below the casing.","evidenceIds":["e1"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-25: split by point of annex 5.53.1, chapter 4: points 2 (casing and tool depth), 3 (borehole water level in sand below groundwater) and 4 (sealing unless the contract documents state otherwise; immediate bottom-up backfilling) have separate triggers, and the contract-documents exception is worded for sealing only. Successors: lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd. The original keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record: annex 5.53.1, chapter 4, points 2 (casing and tool depth), 3 (borehole water level in sand below groundwater) and 4 (sealing unless the contract documents state otherwise, and immediate bottom-up backfilling) are separately numbered requirements with their own triggers, conditions and exception. Original meaning and history are kept unchanged.","successorIds":["lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b","lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b","lk-d0e95208-351f-439d-95fc-994af5bd74d0","lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd"]}}
```

## lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a

- inputSha256: `46b94073366686aa8e9e6575da41b23a6b02fdf2b670f84eb8aba933611a1941`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (context), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (cited), flemish-vlarem-ii-1995/p-abe1c419dcdd3e2b1f23129a (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a","kind":"obligation","title":"VLAREM II art. 4.2.8.2.1, § 2 (Part 4, chapter 4.2: classified discharges of household wastewater of rubric 3.2 in a municipality whose municipal zoning plan is final, version from 5 March 2010): in the central area or the collectively optimised outlying area household wastewater is preferably discharged directly into the public sewer; where the drainage situation or the treatment technology used requires it, the municipal authority may require that it first passes through an individual pretreatment installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-739215dc2830ba007c77a3a4","versionStart":"2010-03-05","quote":"§ 2. In het centrale gebied of het collectief geoptimaliseerde buitengebied wordt het huishoudelijk afvalwater bij voorkeur rechtstreeks geloosd in de openbare riolering. Indien de afwateringssituatie of de aard van de toegepaste zuiveringstechnologie dit vereist, kan door het gemeentebestuur opgelegd worden dat het afvalwater via een individuele voorbehandelingsinstallatie moet worden geleid alvorens te lozen in de openbare riolering."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 from a classified installation within chapter 4.2, in the central area or the collectively optimised outlying area of a municipality whose zoning plan is final. The power to impose pretreatment lies with the municipal authority ('gemeentebestuur').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Preferably discharges the household wastewater directly into the public sewer. Routes it through an individual pretreatment installation before discharge into the public sewer only where the municipal authority so requires because the drainage situation or the treatment technology used requires it; without such a requirement the text sets a preference, not a duty.","evidenceIds":["e1"]},"conditions":[{"text":"The discharge is located in the central area or the collectively optimised outlying area.","evidenceIds":["e1"]},{"text":"Section 4.2.8 governs the discharge of household wastewater in a municipality whose municipal zoning plan is final.","evidenceIds":["e2"]},{"text":"Chapter 4.2 (Part 4, classified installations; art. 3.1.1, § 1) applies to the discharge of household wastewater of rubric 3.2 (art. 4.2.1.1, version from 8 April 2025).","evidenceIds":["e3","e5","e6"]},{"text":"Not covered: under art. 4.2.1.1 the conditions for discharging household wastewater from dwellings, and household wastewater not from dwellings with a flow of at most 600 m3/year, each with any associated treatment installation, are in Part 6.","evidenceIds":["e4"]},{"text":"The pretreatment duty arises only when the municipal authority imposes it, and only where the drainage situation or the nature of the treatment technology used requires it.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.2.8.2.1. The authentic Belgian Official Gazette text was not checked.","For household wastewater that chapter 4.2 leaves to Part 6, art. 6.2.2.2.1, § 2 (section 6.2.2, version from 5 September 2016) states the same preference and gives the power to require a pretreatment installation to the college of mayor and aldermen; that provision is not stated in this record.","Transitional rules of subsection 4.2.8.4 (art. 4.2.8.4.1) appear only as '...' in the archived consolidations and stay unknown.","LR5 improvement 2026-12-25: title, actor and conditions now state the final-zoning-plan condition of section 4.2.8, the chapter 4.2 scope of art. 4.2.1.1 (classified rubric 3.2 discharges, with household wastewater of dwellings and other household wastewater up to 600 m3/year left to Part 6) and that pretreatment is due only when the municipal authority imposes it.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-77af8bae-1566-44b4-b304-d689b8d51c01

- inputSha256: `9a70daf2b2d8def71b0c9fbf341e4b3e0203ed0480358c3c3fd78357f4c4ff07`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995/p-77af8bae1566e4b42304d689 (cited), flemish-vlarem-ii-1995/p-53fc571570c220c1f8f84a0f (context), flemish-vlarem-ii-1995/p-53d61e938403160fc3bc4f73 (context), flemish-vlarem-ii-1995/p-2f91c361fbce73a003fb4f2c (cited), flemish-vlarem-ii-1995/p-146b0ed64f112bf2900e4e93 (context), flemish-vlarem-ii-1995/p-7b9d6126ee335ba1bc7b91de (context), flemish-vlarem-ii-1995/p-b9d4d0c0805f76d64ee9ecb0 (cited), flemish-vlarem-ii-1995/p-d7c83a726afd55c39ffcdfa4 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-edef6a60f6b88f6b416fff8a (context), flemish-vlarem-ii-1995/p-96140621710067d00ca0a8dd (cited), flemish-vlarem-ii-1995/p-262808132d8c877f99e19a36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77af8bae-1566-44b4-b304-d689b8d51c01","kind":"obligation","title":"VLAREM II art. 5.32.3.9 (Part 5, section 5.32.3 spectacle halls: halls of rubric 32.1.2° and, of rubric 32.2, cinemas, theatres, variety theatres and party halls with a performance area, halls for sports events and multipurpose halls hosting those activities): without prejudice to chapter 4.5, the necessary measures are taken to prevent noise coming from the hall from disturbing the neighbours","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77af8bae1566e4b42304d689","quote":"Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f91c361fbce73a003fb4f2c","versionStart":"2014-10-04","quote":"§1. Deze afdeling is van toepassing op schouwspelzalen als vermeld in rubriek 32.1.2° van de indelingslijst en de volgende schouwspelzalen, vermeld in rubriek 32.2 van de indelingslijst:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f91c361fbce73a003fb4f2c","versionStart":"2014-10-04","quote":"1° bioscopen;\n2° schouwburgen, variététheaters en feestzalen met een speelruimte;\n3° zalen voor sportmanifestaties;\n4° polyvalente zalen waarin een activiteit als vermeld in punt 1°, 2° en 3°, plaatsvindt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9d4d0c0805f76d64ee9ecb0","quote":"Afdeling 5.32.3. Schouwspelzalen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96140621710067d00ca0a8dd","quote":"DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Operator of a classified spectacle hall within section 5.32.3 (art. 5.32.3.1, § 1). The article is worded passively and does not name the responsible person.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Takes the necessary measures to prevent noise coming from the hall from disturbing the neighbours.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to chapter 4.5.","evidenceIds":["e1"]},{"text":"Section 5.32.3 applies to spectacle halls of rubric 32.1.2° of the classification list and to the following spectacle halls of rubric 32.2: cinemas; theatres, variety theatres and party halls with a performance area; halls for sports events; multipurpose halls in which such an activity takes place (art. 5.32.3.1, § 1, version from 4 October 2014).","evidenceIds":["e2","e3","e4"]},{"text":"Part 5 sets sectoral conditions for classified installations (art. 3.1.1, § 1). Negative case: on this text a hall that is not such a classified spectacle hall, for example a warehouse or workshop hall, is not covered.","evidenceIds":["e5","e6","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); art. 5.32.3.9 is listed there without a version date, and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording. The authentic Belgian Official Gazette text was not checked.","Chapter 4.5 (noise) is referred to but not stated in this record; what measures are 'necessary' is not specified by the article.","LR5 improvement 2026-12-25: title, actor and conditions now state the section 5.32.3 scope of art. 5.32.3.1, § 1 (classified spectacle halls) and the Part 5 classified-installation scope, with a negative case; the duty lies with the hall operator, not with a contractor working in the hall.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15

- inputSha256: `56874b96a812f632104df689ac57cb397816f77135b149f4c7e91713d085bcaa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c4674998e6944cee176d40a0 (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (cited), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15","kind":"prohibition","title":"VLAREM II art. 4.7.0.1, § 5 (Part 4, general environmental conditions for classified installations, version from 1 March 2009): high-speed mechanical tools (sanding discs, grinders, drills and the like), high-pressure water cleaners and air compressors may not be used to work, cut or clean objects or surfaces of or coated with asbestos-containing material, or to remove asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-783ef937ceb5564dc2b2c54b","versionStart":"2009-03-01","quote":"§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."}],"actor":{"text":"Anyone working on asbestos-containing material within a classified installation or activity, to which Part 4 applies (art. 3.1.1, § 1); the paragraph names no specific actor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not use the specified high-speed mechanical tools, high-pressure water cleaners or air compressors for the listed asbestos work.","evidenceIds":["e1"]},"conditions":[{"text":"Working, cutting or cleaning objects or surfaces made of or coated with asbestos-containing material, or removing asbestos.","evidenceIds":["e1"]},{"text":"Part 4 sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.7.0.1, § 5. The authentic Belgian Official Gazette text was not checked.","For non-classified installations, art. 6.4.0.1, § 5 (Part 6) has the same wording; it is stated in lk-b41805ad-658b-48e7-9833-2a7f554db564.","The federal Code on well-being at work, art. VI.3-14, has its own ban for workers (lk-ade7ded6-84b9-4c87-af9b-e1e83815a728) and, since 22 December 2025, a derogation allowing tools that produce fine particles only for removal under chapter X, section 5 of title VI.3, if, among other conditions, the tool has manufacturer-fitted integrated extraction with an absolute filter (lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f). Art. 4.7.0.1, § 5 states no such derogation; the federal derogation is not read as an exception to this regional ban, and how the two regimes interact was not researched.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately.","LR5 improvement 2026-12-25: title, actor and a condition now cite art. 4.7.0.1, § 5 and state the Part 4 classified-installation scope (art. 3.1.1, § 1); the Part 6 parallel and the separate federal workers' rule are named.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29

- inputSha256: `0eb0e5a90cf68cc7b4298767ce76b6e02b9f6632406ca3838dc2245d47f959c4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-702c0552d8fcfc3f14a01661 (context), flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (cited), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29","kind":"prohibition","title":"VLAREM II art. 4.2.8.2.1, § 1 (Part 4, chapter 4.2: classified discharges of household wastewater of rubric 3.2, version from 5 March 2010): in a municipality whose municipal zoning plan is final, household wastewater discharged in the central area or the collectively optimised outlying area may not contain textile fibres, plastic packaging or solid household waste, mineral oils, flammable substances or volatile solvents, other petroleum-ether-extractable substances above 0.5 g/l, or other substances that can make the sewer water toxic or dangerous","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld is de lozing van huishoudelijk afvalwater gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied toegelaten onder de volgende algemene voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"1° het geloosde afvalwater mag noch textielvezels, noch verpakkingsmateriaal in plastiek, noch vaste huishoudelijke afvalstoffen van organische of niet organische aard bevatten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"2° het geloosde afvalwater mag niet bevatten :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"a) minerale oliën, ontvlambare stoffen en vluchtige solventen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"b) andere stoffen extraheerbaar met petroleumether, met een gehalte van hoger dan 0,5 g/l;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"c) andere stoffen die het rioleringswater giftig of gevaarlijk kunnen maken."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 from a classified installation within chapter 4.2, in the central area or the collectively optimised outlying area of a municipality whose zoning plan is final.","evidenceIds":["e1","e8"]},"action":{"text":"Ensures the discharged wastewater contains no textile fibres, plastic packaging or solid household waste of organic or inorganic nature, no mineral oils, flammable substances or volatile solvents, no other petroleum-ether-extractable substances above 0.5 g/l, and no other substances that can make the sewer water toxic or dangerous.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Municipality whose municipal zoning plan is final; discharge located in the central area or the collectively optimised outlying area.","evidenceIds":["e1"]},{"text":"Section 4.2.8 governs the discharge of household wastewater in a municipality whose municipal zoning plan is final.","evidenceIds":["e7"]},{"text":"Chapter 4.2 (Part 4, classified installations; art. 3.1.1, § 1) applies to the discharge of household wastewater of rubric 3.2 (art. 4.2.1.1, version from 8 April 2025).","evidenceIds":["e8","e10","e11"]},{"text":"Not covered: under art. 4.2.1.1 the conditions for discharging household wastewater from dwellings, and household wastewater not from dwellings with a flow of at most 600 m3/year, each with any associated treatment installation, are in Part 6.","evidenceIds":["e9"]}],"quantities":[{"text":"Other petroleum-ether-extractable substances: not above 0.5 g/l.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.2.8.2.1. The authentic Belgian Official Gazette text was not checked.","For household wastewater that chapter 4.2 leaves to Part 6, art. 6.2.2.2.1, § 1 (section 6.2.2, non-classified discharges in a municipality whose zoning plan is final, version from 5 September 2016) sets the same composition conditions; that provision is not stated in this record.","Transitional rules of subsection 4.2.8.4 (art. 4.2.8.4.1) appear only as '...' in the archived consolidations and stay unknown.","LR5 improvement 2026-12-25: title, actor and conditions now state the chapter 4.2 scope of art. 4.2.1.1 (classified rubric 3.2 discharges, with household wastewater of dwellings and other household wastewater up to 600 m3/year left to Part 6); claim evidence narrowed to the quotations that state each claim.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b

- inputSha256: `af3ea731094329e0f2d93ddf31351db97ed3494349e48dbfd64a9f0f83d43df9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 2 (geotechnical borings for ground-stability investigation, version from 1 October 2019): during the boring the casing is drilled along continuously, and the drilling tool may never be more than 0.5 m below the casing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Drills the casing along continuously during the boring, so that the drilling tool is never more than 0.5 m below the casing.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Throughout the boring.","evidenceIds":["e5"]}],"quantities":[{"text":"The drilling tool may never be more than 0.5 m below the casing.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 2 (casing advanced continuously, tool never more than 0.5 m below the casing). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 2 (casing advanced continuously, tool never more than 0.5 m below the casing)."}]}
```

## lk-d0e95208-351f-439d-95fc-994af5bd74d0

- inputSha256: `2e5fad6a172563d90ce6772fa352181e93e87a5b28bc5ef9b444cdb1e14847b5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0e95208-351f-439d-95fc-994af5bd74d0","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 4, first and second sentences (geotechnical borings for ground-stability investigation, version from 1 October 2019): in principle all borings for the ground investigation are sealed, unless the contract documents state otherwise; in those special cases the contract documents specify which borings must be sealed and which not","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Seals all borings made for the ground investigation, unless the contract documents state otherwise.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where the contract documents state otherwise, they specify which borings must be sealed and which not; only the borings so specified are sealed.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The text does not define 'afdichten' or say how sealing relates to the backfilling of the third and fourth sentences of point 4 (lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd).","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 4, first and second sentences (sealing of borings unless the contract documents state otherwise). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 4, first and second sentences (sealing of borings unless the contract documents state otherwise)."}]}
```

## lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd

- inputSha256: `b491ffce6e6deabbd9405e016e842a9c1d6bc4dbc9a73f030a0bfe587c1b56f4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 4, third and fourth sentences (geotechnical borings for ground-stability investigation, version from 1 October 2019): a boring must be backfilled immediately after the test is carried out, namely during the withdrawal of the casing, from the bottom up, with an execution technique that guarantees complete filling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Backfills the boring immediately after the test, during the withdrawal of the casing, from the bottom up, using an execution technique that guarantees complete filling.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Immediately after the test is carried out, during the withdrawal of the casing.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The contract-documents exception of point 4 is worded for sealing ('afgedicht'); these sentences state no exception of their own. The last sentence of point 4 (the field-investigation report must show the numbers and lengths of the borings) is not stated in this record.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 4, third and fourth sentences (immediate bottom-up backfilling with complete filling). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 4, third and fourth sentences (immediate bottom-up backfilling with complete filling)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-71ca146c-b2fa-4d7f-8918-9f212466083d, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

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

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-71ca146c-b2fa-4d7f-8918-9f212466083d, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-71ca146c-b2fa-4d7f-8918-9f212466083d, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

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

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-d0e95208-351f-439d-95fc-994af5bd74d0, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-cb3965d2587a8cf8956257ce (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
§ 8. Na het vullen moet iedere fles gecontroleerd wor­den op lekdicht­heid van zowel de kraanuit­laat als de verbin­ding kraan-flessenhals om iedere fles te ver­wij­deren die een lek zou vertonen.
```

### flemish-vlarem-ii-1995 p-8d8861b4192ed970de25f680 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.16.7.2. (vanaf )
De aflevereenheid moet zo zijn geïn­stalleerd dat:
1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;
2° geen schade aan de binnenleiding wordt veroor­zaakt;
3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;
4° geen geluiden of trillingen in de binnenleiding ont­staan.
5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-18cca76a7c99a674a506c81a (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.19.2.3.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-ec718c9d382f09908aa7bc09 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
§ 5. In de in § 1 bedoelde omheinde zone mogen slechts de voertuigen nodig voor de bevoorrading, voor het laden en het lossen van de verplaatsbare recipiënten of voor de onontbeerlijke werken, binnendringen.
```

### flemish-vlarem-ii-1995 p-04e964ed44b76d1633b1ccc7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093, lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.16.7.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-929c3aa338d66ace8bd0ab40 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093, lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.2.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk.
```

### flemish-vlarem-ii-1995 p-36df91771ce7a484b7fbf967 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.8.
5.16.6.8. (01/06/2015 - ...)
5.16.6.9.
5.16.6.9. (01/06/2015 - ...)
5.16.6.10.
5.16.6.10. (01/06/2015 - ...)
5.16.6.11.
5.16.6.11. (01/06/2015 - ...)
5.16.6.12.
5.16.6.12. (01/06/2015 - ...)
5.16.6.13.
5.16.6.13. (01/06/2015 - ...)
5.16.6.14.
5.16.6.14. (01/06/2015 - ...)
5.16.6.15.
5.16.6.15. (01/06/2015 - ...)
5.16.6.16.
5.16.6.16. (01/06/2015 - ...)
5.16.6.17.
5.16.6.17. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-c22bfef0fdf44b7b2bc28810 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]
5.16.7.1.
5.16.7.1. (... - ...)
5.16.7.2.
5.16.7.2. (... - ...)
5.16.7.3.
5.16.7.3. (04/10/2014 - ...)
5.16.7.4.
5.16.7.4. (01/10/2019 - ...)
5.16.7.5.
5.16.7.5. (01/10/2019 - ...)
5.16.7.6.
5.16.7.6. (01/10/2019 - ...)
5.16.7.7.
5.16.7.7. (01/10/2019 - ...)
5.16.7.8.
5.16.7.8. (04/10/2014 - ...)
5.16.7.9.
5.16.7.9. (04/10/2014 - ...)
[Afdeling 5.16.8. Inrichtingen voor de bevoorrading van motorvoertuigen met [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] aardgas of tot aardgaskwaliteit opgewaardeerd [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] biogas, andere dan deze vermeld in afdeling 5.16.7 (ing. BVR 23 december 2012, art. 87, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-a42ae3e5363947e3a22ed46e (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.8.1.
5.16.8.1. (23/02/2017 - ...)
5.16.8.2.
5.16.8.2. (01/01/2025 - ...)
5.16.8.3.
5.16.8.3. (01/10/2019 - ...)
5.16.8.4.
5.16.8.4. (01/10/2019 - ...)
5.16.8.5.
5.16.8.5. (23/02/2017 - ...)
5.16.8.6.
5.16.8.6. (23/02/2017 - ...)
5.16.8.7.
5.16.8.7. (01/10/2019 - ...)
5.16.8.8.
5.16.8.8. (04/10/2014 - ...)
5.16.8.9.
5.16.8.9. (31/03/2012 - ...)
[Afdeling 5.16.9. Inrichtingen voor de bevoorrading van motorvoertuigen met waterstof (ing. BVR 3 mei 2019, art. 133, I: 1 oktober 2019)]
5.16.9.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5e59bf2a03207531bb665cd (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bd9af1cbf3fc370db79d4971 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-901b41f6b84edeb491439480 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-812219583f2428af58a8c13f (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.7.
5.16.6.7. (01/06/2015 - ...)
5.16.6.8.
5.16.6.8. (01/06/2015 - ...)
5.16.6.9.
5.16.6.9. (01/06/2015 - ...)
5.16.6.10.
5.16.6.10. (01/06/2015 - ...)
5.16.6.11.
5.16.6.11. (01/06/2015 - ...)
5.16.6.12.
5.16.6.12. (01/06/2015 - ...)
5.16.6.13.
5.16.6.13. (01/06/2015 - ...)
5.16.6.14.
5.16.6.14. (01/06/2015 - ...)
5.16.6.15.
5.16.6.15. (01/06/2015 - ...)
5.16.6.16.
5.16.6.16. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d064603e84b9553288ef3c5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.17.
5.16.6.17. (01/06/2015 - ...)
[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]
5.16.7.1.
5.16.7.1. (... - ...)
5.16.7.2.
5.16.7.2. (... - ...)
5.16.7.3.
5.16.7.3. (04/10/2014 - ...)
5.16.7.4.
5.16.7.4. (01/10/2019 - ...)
5.16.7.5.
5.16.7.5. (01/10/2019 - ...)
5.16.7.6.
5.16.7.6. (01/10/2019 - ...)
5.16.7.7.
5.16.7.7. (01/10/2019 - ...)
5.16.7.8.
5.16.7.8. (04/10/2014 - ...)
5.16.7.9.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9e467cd7d429f6aad763c78b (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.7.9. (04/10/2014 - ...)
[Afdeling 5.16.8. Inrichtingen voor de bevoorrading van motorvoertuigen met [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] aardgas of tot aardgaskwaliteit opgewaardeerd [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] biogas, andere dan deze vermeld in afdeling 5.16.7 (ing. BVR 23 december 2012, art. 87, I: 31 maart 2012)]
5.16.8.1.
5.16.8.1. (23/02/2017 - ...)
5.16.8.2.
5.16.8.2. (01/01/2025 - ...)
5.16.8.3.
5.16.8.3. (01/10/2019 - ...)
5.16.8.4.
5.16.8.4. (01/10/2019 - ...)
5.16.8.5.
5.16.8.5. (23/02/2017 - ...)
5.16.8.6.
5.16.8.6. (23/02/2017 - ...)
5.16.8.7.
5.16.8.7. (01/10/2019 - ...)
5.16.8.8.
5.16.8.8. (04/10/2014 - ...)
5.16.8.9.
5.16.8.9. (31/03/2012 - ...)
```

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

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-708dcd5c-53bb-4456-a920-9ea1a7c49b1f)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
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

### flemish-vlarem-ii-1995 p-ee3b80a37c4f180be215d694 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.3.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling gebeurt in druktoestellen.
```

### flemish-vlarem-ii-1995 p-8a87e0241849467e448025d1 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
[Subafdeling 5.18.2.11. Herstellingen van beschermingsstroken en hellingen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.11.1.
5.18.2.11.1. (20/09/2013 - ...)
[Subafdeling 5.18.2.12. Ontginningen nabij eerder uitgevoerde wederaanvullingen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.12.1.
5.18.2.12.1. (20/09/2013 - ...)
5.18.2.12.2.
5.18.2.12.2. (20/09/2013 - ...)
[Subafdeling 5.18.2.13. Afgraving van steenkoolterrils (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.13.1.
5.18.2.13.1. (23/02/2017 - ...)
5.18.2.13.2.
5.18.2.13.2. (20/09/2013 - ...)
5.18.2.13.3.
5.18.2.13.3. (20/09/2013 - ...)
[Subafdeling 5.18.2.14. Het gebruik van springstoffen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.14.1.
5.18.2.14.1. (23/02/2017 - ...)
Afdeling 5.18.3. [... (opgeh. BVR 19 september 2008)]
5.18.3.1.
```

### flemish-vlarem-ii-1995 p-0e0912bfc8d1741787f1c3f8 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
5.18.3.1. (01/03/2009 - ...)
HOOFDSTUK 5.19. HOUT
Afdeling 5.19.1. Algemene bepalingen
5.19.1.1.
5.19.1.1. (31/03/2012 - ...)
5.19.1.2.
5.19.1.2. (23/02/2017 - ...)
5.19.1.3.
5.19.1.3. (23/02/2017 - ...)
5.19.1.4.
5.19.1.4. (24/11/2019 - ...)
Afdeling 5.19.2. Chemisch behandelen van hout en soortgelijke produkten
Subafdeling 5.19.2.1. Gemeenschappelijke bepalingen
5.19.2.1.1.
5.19.2.1.1. (23/02/2017 - ...)
5.19.2.1.2.
5.19.2.1.2. (03/09/2022 - ...)
Subafdeling 5.19.2.2. Indompeling in vloeistoffen bij atmosferische druk
5.19.2.2.1.
5.19.2.2.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-578a328530a4fb7c2e73f333 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
5.19.2.2.2.
5.19.2.2.2. (07/09/2009 - ...)
5.19.2.2.3.
5.19.2.2.3. (07/09/2009 - ...)
Subafdeling 5.19.2.3. Behandeling in druktoestellen
5.19.2.3.1.
5.19.2.3.1. (... - ...)
5.19.2.3.2.
5.19.2.3.2. (... - ...)
5.19.2.3.3.
5.19.2.3.3. (23/02/2017 - ...)
5.19.2.3.4.
5.19.2.3.4. (20/09/2013 - ...)
5.19.2.3.5.
5.19.2.3.5 (07/09/2009 - ...)
HOOFDSTUK 5.20. INDUSTRIELE INRICHTINGEN DIE LUCHTVERONTREINIGING KUNNEN VEROORZAKEN
Afdeling 5.20.1. Algemene bepalingen
5.20.1.1.
5.20.1.1. (03/11/2026 - ...)
[Afdeling 5.20.2. Petroleumraffinaderijen]
```

### flemish-vlarem-ii-1995 p-45b46d5a85ac988b6f72dd25 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.1.1. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-2c3d182c7d48797db010244a (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19.
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-77af8bae-1566-44b4-b304-d689b8d51c01, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-77af8bae-1566-44b4-b304-d689b8d51c01, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-77af8bae-1566-44b4-b304-d689b8d51c01, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-edef6a60f6b88f6b416fff8a (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
4.10.1.1.
4.10.1.1. (01/01/2021 - ...)
4.10.1.2.
4.10.1.2. (08/01/2026 - ...)
4.10.1.3.
4.10.1.3. (01/01/2024 - ...)
4.10.1.4.
4.10.1.4. (01/01/2024 - ...)
4.10.1.5.
4.10.1.5. (20/07/2026 - ...)
4.10.1.6.
4.10.1.6. (01/01/2024 - ...)
4.10.1.7.
4.10.1.7. (01/07/2024 - ...)
HOOFDSTUK 4.11. BEHEERSING VAN VERONTREINIGING DOOR KUNSTSTOF GRANULAAT
4.11.1.
4.11.1. (01/01/2025 - ...)
4.11.2.
4.11.2. (01/01/2025 - ...)
4.11.3.
```

### flemish-vlarem-ii-1995 p-96140621710067d00ca0a8dd (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
4.11.3. (01/01/2025 - ...)
4.11.4.
4.11.4. (01/01/2025 - ...)
DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 5.1. AARDOLIE OF AARDOLIEPRODUKTEN
5.1.0.1.
5.1.0.1. (03/11/2026 - ...)
HOOFDSTUK 5.2. INRICHTINGEN VOOR DE VERWERKING VAN AFVALSTOFFEN
Afdeling 5.2.1. Algemene bepalingen
Toepassingsgebied
5.2.1.1.
5.2.1.1. (04/10/2014 - ...)
De aanvaarding en registratie van afvalstoffen
5.2.1.2.
5.2.1.2. (01/06/2020 - ...)
Het werkplan
5.2.1.3.
5.2.1.3. (20/09/2013 - ...)
Inrichting en infrastructuur
5.2.1.4.
```

### flemish-vlarem-ii-1995 p-262808132d8c877f99e19a36 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26, lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.2.1.4. (01/01/2019 - ...)
5.2.1.5.
5.2.1.5. (01/10/2019 - ...)
De uitbating
5.2.1.6.
5.2.1.6. (01/10/2019 - ...)
5.2.1.7.
5.2.1.7. (26/11/2022 - ...)
5.2.1.8.
5.2.1.8. (23/02/2017 - ...)
Brandvoorkoming en brandbestrijding
5.2.1.9.
5.2.1.9. (23/02/2017 - ...)
Afdeling 5.2.2. Inrichtingen voor het opslaan en behandelen van afvalstoffen
Subafdeling 5.2.2.1. [Recyclageparken (verv. BVR 3 mei 2019, art. 41, I: 1 oktober 2019)]
5.2.2.1.0.
5.2.2.1.0. (01/10/2019 - ...)
De aanvaarding van afvalstoffen
5.2.2.1.1.
5.2.2.1.1. (26/11/2022 - ...)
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

### flemish-vlarem-ii-1995 p-2c111cac6e1e3029a928caa6 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
Subafdeling 4.2.5.1. Controle-inrichting en bemonsteringsapparatuur
4.2.5.1.1.
4.2.5.1.1. (23/02/2017 - ...)
4.2.5.1.2.
4.2.5.1.2. (23/02/2017 - ...)
Subafdeling 4.2.5.2. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.5.2.1.
4.2.5.2.1. (01/10/2019 - ...)
Subafdeling 4.2.5.3. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.5.3.1.
4.2.5.3.1. (05/12/2025 - ...)
Subafdeling 4.2.5.4. Controleprogramma bij de lozing van afvalwaterzuiveringsinstalla-ties waarin "stedelijk" afvalwater wordt behandeld
4.2.5.4.1.
4.2.5.4.1. (23/02/2017 - ...)
4.2.5.4.2.
4.2.5.4.2. (20/09/2013 - ...)
Afdeling 4.2.6. Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.2.6.1.
4.2.6.1. (08/04/2025 - ...)
TUSSENTITEL LOZING VAN HUISHOUDELIJK AFVALWATER
```

### flemish-vlarem-ii-1995 p-846c3900c21a9f6d733b184f (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
Afdeling 4.2.7. [... (opgeh. BVR 23 december 2011, art. 48, I: 31 maart 2012)]
Subafdeling 4.2.7.1. Lozing van huishoudelijk afvalwater in de gewone oppervlaktewaters of in de kunstmatige afvoerwegen voor hemelwater
4.2.7.1.1.
4.2.7.1.1. (31/03/2012 - ...)
4.2.7.1.2.
4.2.7.1.2. (31/03/2012 - ...)
Subafdeling 4.2.7.2. Lozing van huishoudelijk afvalwater in de openbare riolering
4.2.7.2.1.
4.2.7.2.1. (31/03/2012 - ...)
Subafdeling 4.2.7.3. Werking en onderhoud van individuele voorbehandelingsinstallaties, zoals septische putten
4.2.7.3.1.
4.2.7.3.1. (31/03/2012 - ...)
Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]
4.2.8.1.1.
4.2.8.1.1. (01/10/2019 - ...)
4.2.8.1.2.
4.2.8.1.2. (01/08/2008 - ...)
Subafdeling 4.2.8.2. [Lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied (verv. BVR 20 november 2009, art. 11)]
4.2.8.2.2.
```

### flemish-vlarem-ii-1995 p-1d8bb8aff95040868def4c6d (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
4.2.8.2.2. (05/09/2016 - ...)
4.2.8.2.1.
4.2.8.2.1. (05/03/2010 - ...)
Subafdeling 4.2.8.3. Werking en onderhoud van individuele voorbehandelingsinstallaties
4.2.8.3.1.
4.2.8.3.1. (04/10/2014 - ...)
Subafdeling 4.2.8.4. Overgangsregels
4.2.8.4.1.
4.2.8.4.1. (05/03/2010 - ...)
Afdeling 4.2.9. Lozing van bemalingswater
4.2.9.1.
4.2.9.1. (08/04/2025 - ...)
HOOFDSTUK 4.3. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING
Afdeling 4.3.1. Algemene bepalingen
4.3.1.1.
4.3.1.1. (08/04/2025 - ...)
4.3.1.2.
4.3.1.2. (08/04/2025 - ...)
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-53d61e938403160fc3bc4f73 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-2f91c361fbce73a003fb4f2c (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§1. Deze afdeling is van toepassing op schouwspelzalen als vermeld in rubriek 32.1.2° van de indelingslijst en de volgende schouwspelzalen, vermeld in rubriek 32.2 van de indelingslijst:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° bioscopen;
2° schouwburgen, variététheaters en feestzalen met een speelruimte;
3° zalen voor sportmanifestaties;
4° polyvalente zalen waarin een activiteit als vermeld in punt 1°, 2° en 3°, plaatsvindt.
```

### flemish-vlarem-ii-1995 p-146b0ed64f112bf2900e4e93 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
Artikel 5.32.3.10 is van toepassing op muziekactiviteiten in polyvalente zalen als vermeld in rubriek 32.2.2° van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7b9d6126ee335ba1bc7b91de (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.31.3.1.
5.31.3.1. (20/09/2013 - ...)
HOOFDSTUK 5.32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
Afdeling 5.32.1. Algemene bepalingen
5.32.1.1.
5.32.1.1. (... - ...)
5.32.1.2.
5.32.1.2. (04/10/2014 - ...)
5.32.1.3.
5.32.1.3. (04/10/2014 - ...)
5.32.1.4.
5.32.1.4. (04/10/2014 - ...)
5.32.1.5.
5.32.1.5. (04/10/2014 - ...)
5.32.1.6.
5.32.1.6. (04/10/2014 - ...)
5.32.1.7.
5.32.17. (04/10/2014 - ...)
5.32.1.8.
5.32.1.8. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-b9d4d0c0805f76d64ee9ecb0 (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.32.1.9.
5.32.1.9. (04/10/2014 - ...)
Afdeling 5.32.2 [Inrichtingen met muziekactiviteiten (verv. BVR 17 februari 2012, art. 6, I: 1 januari 2013)]
5.32.2.1.
5.32.2.1. (01/01/2013 - ...)
5.32.2.2.
5.32.2.2. (20/09/2013 - ...)
5.32.2.2bis.
5.32.2.2bis. (01/10/2019 - ...)
5.32.2.3.
5.32.2.3. (23/02/2017 - ...)
5.32.2.4.
5.32.2.4. (04/10/2014 - ...)
5.32.2.4bis.
5.32.2.4bis. (04/10/2014 - ...)
5.32.2.5.
5.32.2.5. (01/10/2019 - ...)
5.32.2.6.
5.32.2.6. (04/10/2014 - ...)
Afdeling 5.32.3. Schouwspelzalen
```

### flemish-vlarem-ii-1995 p-d7c83a726afd55c39ffcdfa4 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.32.3.1.
5.32.3.1. (04/10/2014 - ...)
5.32.3.2.
5.32.3.2. (04/10/2014 - ...)
5.32.3.3.
5.32.3.3. (04/10/2014 - ...)
5.32.3.4.
5.32.3.4. (04/10/2014 - ...)
5.32.3.5.
5.32.3.5. (04/10/2014 - ...)
5.32.3.6.
5.32.3.6. (04/10/2014 - ...)
5.32.3.7.
5.32.3.7. (04/10/2014 - ...)
5.32.3.8.
5.32.3.8. (04/10/2014 - ...)
5.32.3.9.
5.32.3.9. (... - ...)
5.32.3.10.
5.32.3.10. (01/10/2019 - ...)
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

