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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-051e04bf-b00b-4802-880d-e3e43179a5ed

- inputSha256: `aed3ea1f36be99799e459241ec697b96467df6448ad9d2019abad33ee4660eb4`
- dependencyDigests: `{"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6": "7b1134ca1d1a752d0ec5870c20435b2b9e5df47d6c4659885f081b06c30c411c"}`
- passages: flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (cited), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-051e04bf-b00b-4802-880d-e3e43179a5ed","kind":"obligation","title":"Recognised heritage depot subsidy under a cooperation agreement (Government decree Article 10.1.22, second paragraph): the heritage agency notifies the applicant in writing of the decision of the minister","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"The heritage agency (agentschap).","evidenceIds":["e1"]},"action":{"text":"Inform the recognised heritage depot in writing of the decision of the minister on the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The minister has taken the decision meant in the first paragraph of the article.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.22, version 1455991 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no period for this notice: 30 April is the date for the decision of the minister (lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6), not for the notice.","The article does not mention a digital platform or a secured dispatch for this notice; whether another rule allows or requires one was not determined.","Negative scenario: a notice sent after 30 April is not late under this article.","LR5 improvement 2026-12-23: split from lk-d3702778-5526-4513-b5be-9372d30c352a (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d3702778-5526-4513-b5be-9372d30c352a","evidenceIds":["e1"],"note":"Notice by the agency; e1 repeats e2 of the compound record."},{"type":"DEPENDS_ON","target":"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6","evidenceIds":["e1"],"note":"The notice communicates the decision of the first paragraph."}]}
```

## lk-055dccd8-5b74-462d-8a48-962287120239

- inputSha256: `8e3112aea9bc9ad0011170e55e95292c46a3b6486f75b1f9443139e57e5d18b9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (cited), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (context), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (context), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-055dccd8-5b74-462d-8a48-962287120239","kind":"deadline","title":"Recognised heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.36, first paragraph): the minister decides on the award by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is."}],"actor":{"text":"The minister.","evidenceIds":["e1"]},"action":{"text":"Decide on the award of the subsidy for the recognised heritage municipality under a cooperation agreement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy application is admissible: filed in time and complete.","evidenceIds":["e1","e3"]}],"timing":[{"text":"By 30 April at the latest of the year in which the admissible subsidy application was filed.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.36, version 1456004 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article gives no consequence if the minister decides later or not at all; do not assume a tacit award or refusal. The notice of the decision is in lk-cd0315b0-0db0-48e4-8cac-220c44013513.","The rules on filing and completing the application (Article 10.1.34) are not stated in this record.","Negative scenario: for an application declared inadmissible, this article requires no decision on the award.","LR5 improvement 2026-12-23: split from lk-d231b7e9-9643-422f-b246-e4b31a0b4164 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d231b7e9-9643-422f-b246-e4b31a0b4164","evidenceIds":["e1"],"note":"Decision of the minister; e1 repeats e1 of the compound record."}]}
```

## lk-0676a592-0c03-4591-ad6d-10b59a66547b

- inputSha256: `f9f1ab9b5ee603912d4d908c1e5651ae7f7e0812e16989934b9e1978bc2dd674`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0676a592-0c03-4591-ad6d-10b59a66547b","kind":"financial","title":"Flemish heritage municipality subsidy: yearly health-index adjustment from 1 January 2025 on the December 2024 base (Government decree Article 10.1.43, second paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidy for recognised heritage municipalities (Article 10.1.38, first paragraph) every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"timing":[{"text":"From 1 January 2025. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.43, version 1456011 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The amounts of Article 10.1.38, first paragraph (EUR 90,000, EUR 50,000 or EUR 10,000 depending on the municipality) were read but have no record of their own yet; this link is unresolved.","Negative scenario: a subsidy committed before 1 January 2025 is not indexed under this paragraph.","LR5 improvement 2026-12-23: split from lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3).","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Municipality part of the compound record; e1 repeats its e2."}]}
```

## lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88

- inputSha256: `fc99c173fb663f0db9fc6aba7bf19c135777047828fade2647b398ce535c934c`
- dependencyDigests: `{"lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9": "d36bd7ff57e53b1ec908fc827396ba1d1472260416049f1e8463deeec7285c5b"}`
- passages: flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f1d86b3ab59316d60b44535f (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88","kind":"financial","title":"Flemish intermunicipal heritage service subsidy on agreements concluded before 2026: yearly health-index adjustment from 1 January 2023 on the December 2022 base (Flemish Government decree of 2 September 2022, Article 90)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-f1d86b3ab59316d60b44535f","quote":"Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidies for intermunicipal heritage services (Article 10.1.10) on those agreements every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is granted on the basis of a cooperation agreement concluded before 2026.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2023. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2022.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the Flemish Government decree of 2 September 2022, Article 90 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Whether the third paragraph also governs, from 2028, a cooperation agreement concluded before 2026 that is then still running is not stated in the text. Reading Article 90 as the special rule for those agreements is an interpretation.","The subsidy amount for these agreements can follow an earlier version of Article 10.1.10 (Article 92 of the same decree); that version is not archived here, so the amount is UNKNOWN. The current amount in lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7 is therefore not linked as the base.","Negative scenario: a subsidy on an agreement concluded on or after 1 January 2026 does not fall under this article.","LR5 improvement 2026-12-23: recorded as a successor of lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3), which gave the 2028 start and December 2027 base for every intermunicipal service.","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Transitional rule for the intermunicipal-service subsidy that the compound record left out."},{"type":"EXCEPTION_TO","target":"lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9","evidenceIds":["e1"],"note":"Sets another start date and base index for subsidies on agreements concluded before 2026."}]}
```

## lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4

- inputSha256: `b4200ca9dd59eb49b44697ecfd06810e44c9e8d7cd133dae74b4c1181f95b33f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4","kind":"financial","title":"Premium for archaeological research of human inhumation remains (Government decree Article 11.11.9, first paragraph): commitment or payment is suspended when the premium taker is accused of taking part in a heritage infringement or offence","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."}],"actor":{"text":"The heritage agency, which decides on the application, commits the premium and pays it (Article 11.11.8). Article 11.11.9 itself is in the passive voice.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Suspends the commitment or the payment of a requested premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"conditions":[{"text":"The premium taker is accused of taking part in an infringement (inbreuk) or an offence (misdrijf) as mentioned in Articles 11.2.2 and 11.2.4, § 1, of the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e1"]}],"timing":[{"text":"The accusation comes during the archaeological research or after it. The article does not say how long the suspension lasts.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.11.9, version 1456033, and Article 11.11.8, version 1456032 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period.","The article does not define \"accused\" (beschuldigd): which act, by which authority, is enough is UNKNOWN. It also does not say what ends the suspension if there is no final decision of guilt.","The suspension is provisional. The definitive lapse of the right and the recovery need a final decision of guilt (lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf).","Negative scenario: an accusation about an infringement outside Articles 11.2.2 and 11.2.4, § 1, of the decree does not lead to suspension under this rule.","LR5 improvement 2026-12-23: split from lk-0b160003-a110-4e16-8016-00000000c8c9 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); the infringements and offences are named as in the text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000c8c9","evidenceIds":["e1"],"note":"Suspension part of the compound record; the quotation repeats its e1."}]}
```

## lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9

- inputSha256: `d36bd7ff57e53b1ec908fc827396ba1d1472260416049f1e8463deeec7285c5b`
- dependencyDigests: `{"lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7": "b422ef4d9910431f9790d525e87f4f87590ae62f278b37e789694becd1545c91"}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9","kind":"financial","title":"Flemish intermunicipal heritage service subsidy: yearly health-index adjustment from 1 January 2028 on the December 2027 base (Government decree Article 10.1.43, third paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidy for intermunicipal heritage services (Article 10.1.10) every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"timing":[{"text":"From 1 January 2028. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2027.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.43, version 1456011 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Subsidies on cooperation agreements concluded before 2026 have their own rule: yearly indexation from 1 January 2023 on the December 2022 base (lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88). Whether the third paragraph also governs, from 2028, a cooperation agreement concluded before 2026 that is then still running is not stated in the text. Reading Article 90 as the special rule for those agreements is an interpretation.","Negative scenario: a subsidy on an agreement concluded in 2026 is not indexed under this paragraph before 1 January 2028.","LR5 improvement 2026-12-23: split from lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3).","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Intermunicipal-service part of the compound record; e1 repeats its e3."},{"type":"DEPENDS_ON","target":"lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7","evidenceIds":["e1"],"note":"Article 10.1.10 sets the subsidy amount that this paragraph indexes."}]}
```

## lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6

- inputSha256: `7b1134ca1d1a752d0ec5870c20435b2b9e5df47d6c4659885f081b06c30c411c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (cited), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context), flemish-heritage-government-decree-2014/p-3fefbd5c1433e5fbfad48055 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (cited), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6","kind":"deadline","title":"Recognised heritage depot subsidy under a cooperation agreement (Government decree Article 10.1.22, first paragraph): the minister decides on the award and the amount by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b5c78c37a7f6e849c665a572","versionId":"1361399","versionStart":"2019-01-01","quote":"De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is."}],"actor":{"text":"The minister.","evidenceIds":["e1"]},"action":{"text":"Decide on the award and the amount of the subsidy for the recognised heritage depot under a cooperation agreement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy application is admissible: filed in time and complete.","evidenceIds":["e1","e3"]}],"timing":[{"text":"By 30 April at the latest of the year in which the admissible subsidy application was filed.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.22, version 1455991 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article gives no consequence if the minister decides later or not at all; do not assume a tacit award or refusal. The notice of the decision is in lk-051e04bf-b00b-4802-880d-e3e43179a5ed.","The rules on filing and completing the application (Article 10.1.20) are not stated in this record.","Negative scenario: for an application declared inadmissible, this article requires no decision on the award.","LR5 improvement 2026-12-23: split from lk-d3702778-5526-4513-b5be-9372d30c352a (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d3702778-5526-4513-b5be-9372d30c352a","evidenceIds":["e1"],"note":"Decision of the minister; e1 repeats e1 of the compound record."}]}
```

## lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf

- inputSha256: `b1ab3d52260a99b302afba787896b0b04249d03f1eb7292219660e4e8d5dcda1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf","kind":"financial","title":"Premium for archaeological research of human inhumation remains (Government decree Article 11.11.9, second paragraph): the right lapses for good, with recovery, after a final decision of guilt","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."}],"actor":{"text":"Premium taker, who loses the right. Wrongly paid amounts are recovered from the premium taker; the article is in the passive voice and does not name the recovering authority. The agency decides on and pays this premium (Article 11.11.8).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Loses the right to the premium for archaeological research of human inhumation remains definitively, and wrongly paid amounts are also recovered.","evidenceIds":["e1"]},"conditions":[{"text":"A final judicial or administrative decision finds the premium taker guilty of taking part in the infringement or offence.","evidenceIds":["e1"]},{"text":"The infringement or offence is one mentioned in Articles 11.2.2 and 11.2.4, § 1, of the Immovable Heritage Decree of 12 July 2013, as the first paragraph states.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.11.9, version 1456033, and Article 11.11.8, version 1456032 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period.","An accusation alone leads only to suspension of the commitment or payment (lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4).","The article gives no recovery period, interest rule or procedure. Which amounts count as wrongly paid is not defined.","A separate condition for obtaining this premium (Article 11.11.2, 2°) excludes a premium taker found guilty by a final decision in the last ten years; it is not part of this record.","Negative scenario: an accusation, or a decision that is not yet final, does not trigger the lapse.","LR5 improvement 2026-12-23: split from lk-0b160003-a110-4e16-8016-00000000c8c9 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); \"final judicial or administrative decision\" is stated as in the text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000c8c9","evidenceIds":["e1"],"note":"Lapse and recovery part of the compound record; the quotation repeats its e2."}]}
```

## lk-aac37896-935b-47f2-91d8-ebbe6003658a

- inputSha256: `3cea5fa0dc19e776127e5f196d31e1d62531baf90dce38cc051cb979d9baee10`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aac37896-935b-47f2-91d8-ebbe6003658a","kind":"obligation","title":"Flemish heritage premium or research premium (Government decree Article 11.1.2, second paragraph, first sentence): a beneficiary for whom other public contributions are requested adds a complete overview of them to the request for payment of the balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen."}],"actor":{"text":"The beneficiary (premienemer) of a heritage premium or research premium.","evidenceIds":["e1"]},"action":{"text":"Adds a complete overview of the other public contributions to the request for payment of the balance.","evidenceIds":["e1"]},"conditions":[{"text":"Other public contributions are requested.","evidenceIds":["e1"]},{"text":"The request concerns the balance of a heritage premium or a research premium.","evidenceIds":["e1"]}],"timing":[{"text":"Together with the request for payment of the balance.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The sentence names only the heritage premium and the research premium. Whether a premium under a multi-year premium agreement or an archaeology premium follows the same duty is not settled by this article.","The trigger is that contributions are requested, not that they are received. The article states no separate sanction for a missing overview. The cap that the overview serves is in lk-fe8546b7-f787-439d-8ec8-772d3e421692.","Other documents for the balance of a heritage premium via call are in lk-8b071841-ed87-41e4-af5a-3763dbe36266 (Article 11.2.37).","Negative scenario: if no other public contribution was requested, this sentence requires no overview.","LR5 improvement 2026-12-23: split from lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3); condition and moment of the disclosure duty made explicit.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e1"],"note":"Disclosure duty of the compound record; e1 repeats the first sentence of its e2."}]}
```

## lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d

- inputSha256: `983766e9d705c063d1dec950c14a413991436fe7a4ae7f4a4ae989fec3e204c4`
- dependencyDigests: `{"lk-b246d817-93a7-4be9-b3df-a1083740649a": "e20f216ba64fb6c73aa7c3d4756ce75393db3f66b4ca9be6350f462b30ffcb46"}`
- passages: flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (cited), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d","kind":"prohibition","title":"Flemish heritage operating subsidy (Government decree Article 10.1.50, third paragraph): no cumulation of premiums, subsidies and tax benefits based on the Immovable Heritage Decree for the same activities, works or services","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"Beneficiary of the operating subsidy of Article 10.1.44: a foundation or association with legal personality whose structural work contributes to Flemish immovable heritage policy","evidenceIds":["e1","e2"]},"action":{"text":"May not cumulate premiums, subsidies and tax benefits based on the Immovable Heritage Decree of 12 July 2013 for the same activities, works or services.","evidenceIds":["e1"]},"conditions":[{"text":"The benefits concern the same activities, works or services.","evidenceIds":["e1"]},{"text":"The benefits are based on the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.50, version 1553525, and Article 10.1.44, version 1553519 (publisher start 3 December 2026, no end date). The publisher dates are not a verified effective period. The amending decree that inserted these articles is not archived, so its entry into force and any transitional rule are UNKNOWN.","The ban has no threshold: it applies also when the joint contributions stay below 100% of the costs.","The sentence itself does not name the operating subsidy. Its scope is read from its place in the article on that subsidy; whether it also reaches combinations without an operating subsidy is not settled. Premiums have their own cumulation rule in Article 11.1.2.","The article states no specific sanction for a prohibited cumulation; the consequence was not determined.","Negative scenario: a grant of another authority that is not based on the Immovable Heritage Decree falls under the 100% cap and not under this ban.","LR5 improvement 2026-12-23: split from lk-02aac12d-12e9-43ee-8f26-25f9a8756907 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-02aac12d-12e9-43ee-8f26-25f9a8756907","evidenceIds":["e1"],"note":"Cumulation ban of the compound record; the quotation repeats its e3."},{"type":"EXCEPTION_TO","target":"lk-b246d817-93a7-4be9-b3df-a1083740649a","evidenceIds":["e1"],"note":"Limits the co-financing that the first paragraph allows up to the total and demonstrated costs."}]}
```

## lk-b0afb526-f05b-4f88-8345-008994c2bdb5

- inputSha256: `df4d30957fd0e704a464f552b9ee4b078030798d6e63050e0ef5310e18ea7d49`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-078f045e024698a1f0044d62 (context), flemish-heritage-government-decree-2014/p-e1721cecfcdfce2c634b8190 (cited), flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (cited), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0afb526-f05b-4f88-8345-008994c2bdb5","kind":"deadline","title":"Heritage authorisation granted in first instance (Government decree Article 6.3.11): it lapses if the works have not started after two years or are interrupted for more than three consecutive years","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.6, 1°."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e1721cecfcdfce2c634b8190","versionId":"1361021","versionStart":"2019-01-01","quote":"Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35bf5c0cb421b99248dfff61","versionId":"1455976","versionStart":"2023-01-01","quote":"het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."}],"actor":{"text":"Holder of a heritage authorisation granted in first instance by the heritage agency or by a recognised heritage municipality.","evidenceIds":["e1","e2","e4"]},"action":{"text":"The authorisation lapses if the works have not started two years after it was granted, or if they are interrupted for more than three consecutive years.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation was applied for under the separate procedure of Articles 6.3.2 to 6.3.11 and granted, expressly or tacitly, by the decision notified under Article 6.3.6, point 1.","evidenceIds":["e2","e4","e5"]}],"exceptions":[{"text":"If a premium was requested for the works, the lapse period is suspended for as long as the premium has not been granted.","evidenceIds":["e3"]}],"timing":[{"text":"The two-year period starts on the day after the date of the notification of the decision to the applicant (Article 6.3.6, point 1).","evidenceIds":["e2"]}],"quantities":[{"text":"Two years without a start; more than three consecutive years of interruption.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 6.3.11, version 1361021 (publisher start 1 January 2019, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","An authorisation granted on administrative appeal follows Article 6.3.26 (lk-b4be44ff-5fe0-43d1-a914-5244c907a717), with another starting point and no premium suspension in its text. Works that need an environmental permit or a permit under the Forest Decree or the Nature Decree follow Article 6.4.4 of the Heritage Decree; this record says nothing about the lapse of those permits.","The text does not say what happens to the suspension when the premium is refused or the request is withdrawn, or how the suspension affects the interruption period. The amending decree behind the 2019 version, with any transitional article, is not archived; whether older authorisations follow an earlier rule is UNKNOWN.","Negative scenario: an interruption of exactly three consecutive years is not \"more than three\" and does not lead to lapse under this article.","LR5 improvement 2026-12-23: split from lk-b388b265-a2f5-4add-a6f2-dd11d49f546d (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); limited to first-instance authorisations, starting point quoted in full and the lapse stated as a legal consequence instead of a duty to track it.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","evidenceIds":["e1","e2","e3"],"note":"First-instance rule of the parent record; the quotations repeat its e1 to e3, with e2 completed."}]}
```

## lk-b246d817-93a7-4be9-b3df-a1083740649a

- inputSha256: `e20f216ba64fb6c73aa7c3d4756ce75393db3f66b4ca9be6350f462b30ffcb46`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (cited), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b246d817-93a7-4be9-b3df-a1083740649a","kind":"financial","title":"Flemish heritage operating subsidy (Government decree Article 10.1.50, first and second paragraphs): contributions of all authorities for the same activities are capped at 100% of the costs, and the subsidy is reduced by the excess","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea11c1604ad00e674658a09","versionId":"1553525","versionStart":"2026-12-03","quote":"Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The authority side: the minister grants the operating subsidy of Article 10.1.44, and the agency informs the applicant of the reduction. The second paragraph is in the passive voice and does not name who decides on the reduction.","evidenceIds":["e2","e3"]},"action":{"text":"Reduces the operating subsidy when the joint contributions of the authorities exceed 100%, until they equal 100% of the total and accepted costs. Up to the total and demonstrated costs, other funding from other authorities for the same activities, including European funds, may stand beside the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The beneficiary, a foundation or association with legal personality whose structural work contributes to Flemish immovable heritage policy, receives the operating subsidy of Article 10.1.44.","evidenceIds":["e3"]},{"text":"It also receives funding from other authorities, including any European funds, for the same activities.","evidenceIds":["e1"]},{"text":"It appears that the joint contributions of the authorities exceed 100%.","evidenceIds":["e2"]}],"timing":[{"text":"The agency informs the applicant of the decision to apply the reduction. The article gives no time limit for this.","evidenceIds":["e2"]}],"quantities":[{"text":"Cap: the total and demonstrated costs. Reduction: to 100% of the total and accepted costs.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.50, version 1553525, and Article 10.1.44, version 1553519 (publisher start 3 December 2026, no end date). The publisher dates are not a verified effective period. The amending decree that inserted these articles is not archived, so its entry into force and any transitional rule are UNKNOWN.","Staying below the cap does not make every combination lawful: the third paragraph excludes cumulation of benefits based on the Immovable Heritage Decree for the same activities, works or services (lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d).","The first paragraph speaks of \"demonstrated\" costs (aangetoonde kosten) and the second of \"accepted\" costs (aanvaarde kosten). The article does not explain the difference.","Negative scenario: an operating subsidy and a grant of another authority that together stay at or below the demonstrated costs lead to no reduction under this rule.","LR5 improvement 2026-12-23: split from lk-02aac12d-12e9-43ee-8f26-25f9a8756907 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); the reduction is stated as an act of the authority side, not of the beneficiary.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-02aac12d-12e9-43ee-8f26-25f9a8756907","evidenceIds":["e1","e2"],"note":"Cap and reduction part of the compound record; the quotations repeat its e1 and e2."}]}
```

## lk-b4be44ff-5fe0-43d1-a914-5244c907a717

- inputSha256: `0f7683217b4faec770f85f7ea5649853f43e9a1c33d3449f98f5a0ecd48e8ca5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context), flemish-heritage-government-decree-2014/p-56ef9772534674be67adca13 (cited), flemish-heritage-government-decree-2014/p-f9373afb163cae12bef081ee (context), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (cited), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (context), flemish-heritage-government-decree-2014/p-e90ac51bc163a489ac056455 (context), flemish-heritage-government-decree-2014/p-804b2ba315f47e59f23c364e (cited), flemish-heritage-government-decree-2014/p-e49f7b2c659dd07ebfb18f95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4be44ff-5fe0-43d1-a914-5244c907a717","kind":"deadline","title":"Heritage authorisation granted on administrative appeal (Government decree Article 6.3.26): it lapses if the works have not started after two years or are interrupted for more than three consecutive years","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-77f01e3be6e73ec8d363d6ec","versionId":"1455977","versionStart":"2023-01-01","quote":"bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-804b2ba315f47e59f23c364e","versionId":"1361351","versionStart":"2019-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is."}],"actor":{"text":"Holder of a heritage authorisation granted by the minister on administrative appeal.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The authorisation lapses if the works have not started two years after it was granted, or if they are interrupted for more than three consecutive years.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation was granted by the decision on appeal that the minister notifies under Article 6.3.21.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If the minister does not decide on the appeal in time, the first-instance decision revives, so there is no authorisation granted on appeal.","evidenceIds":["e4"]}],"timing":[{"text":"The two-year period starts on the day after the date of the notification of the decision on appeal (Article 6.3.21).","evidenceIds":["e2"]}],"quantities":[{"text":"Two years without a start; more than three consecutive years of interruption.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 6.3.26, version 1361024 (publisher start 1 January 2019, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Unlike Article 6.3.11 (lk-b0afb526-f05b-4f88-8345-008994c2bdb5), this article contains no suspension while a premium request is pending. Whether the suspension of Article 6.3.11 can nevertheless apply is UNKNOWN; do not assume it.","If the minister does not decide in time, the first-instance decision revives (Article 6.3.20). The text does not say when the two-year period of a revived authorisation starts: UNKNOWN. The amending decree behind the 2019 version, with any transitional article, is not archived; whether older authorisations follow an earlier rule is UNKNOWN.","Negative scenario: an authorisation granted in first instance against which no appeal was lodged does not fall under this article.","LR5 improvement 2026-12-23: recorded as a successor of lk-b388b265-a2f5-4add-a6f2-dd11d49f546d (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415), which stated the first-instance starting point and the premium suspension for every heritage authorisation.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","evidenceIds":["e1","e2"],"note":"Appeal rule, which the parent record covered by speaking of every heritage authorisation without this article."}]}
```

## lk-c796cf69-0daa-4797-a024-622f8e498c98

- inputSha256: `3da6206e170c3fb8e507e3031ee75d5aba5e107c55fa94b971fd3de0fc11cd31`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c796cf69-0daa-4797-a024-622f8e498c98","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, second sentence): the logo \"Met steun van de Vlaamse overheid\" is placed on every publication distributed for the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Place the logo \"Met steun van de Vlaamse overheid\" on every publication distributed in the context of the project, clearly and in reasonable proportion to the logos of any other supporting bodies.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]},{"text":"A publication is distributed in the context of the project.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The logo comes in addition (\"ook\") to the mention of support at activities: lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da. The article does not define \"publication\" (for example whether a website counts) or give a size for the logo. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: a publication that is not distributed in the context of the subsidised project does not need the logo under this article.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); exact logo wording, inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Logo on publications; e1 repeats e2 of the compound record."}]}
```

## lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da

- inputSha256: `283c3cbcdfd54ced103a50d1d8daa7100aadbde5a0d9c728eaff18bdce453bb8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, first sentence): the support of the Flemish authorities is clearly mentioned at every activity linked to the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Clearly mention the support of the Flemish authorities when carrying out every activity that is linked to the project.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]}],"timing":[{"text":"When each activity linked to the project is carried out.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The article does not prescribe a form or wording for this mention. Publications also carry a logo: lk-c796cf69-0daa-4797-a024-622f8e498c98. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: this sentence does not require the logo at an activity that involves no publication.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Mention at activities; e1 repeats e1 of the compound record."}]}
```

## lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c

- inputSha256: `e9c62f31d3851f7bf7abdf70eb2b96fc74e9fa65e412c0982ac1fb318ef2facf`
- dependencyDigests: `{"lk-3d025e88-6a6d-4030-a982-7ca43277b72e": "50094ce0c2550ac30a3e7f8495cd609197f0576b285d95d594369d1f2130aa35"}`
- passages: flemish-heritage-government-decree-2014/p-100a217b849bf0c86c184a95 (context), flemish-heritage-government-decree-2014/p-dc23f07574d91d4100cc3a14 (cited), flemish-heritage-government-decree-2014/p-23f7b6b1cba91cf89d82053b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c","kind":"financial","title":"Flemish heritage depot subsidy: yearly health-index adjustment from 1 January 2023 on the December 2022 base (Government decree Article 10.1.43, first paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dc23f07574d91d4100cc3a14","versionId":"1456011","versionStart":"2023-01-01","quote":"Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidy for recognised heritage depots every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"timing":[{"text":"From 1 January 2023. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2022.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.43, version 1456011 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The paragraph refers to the subsidy in Article 10.1.24, \"first paragraph\", but in the archived text the first paragraph of that article only says that the subsidy includes staff funds; the amount of at least EUR 85,000 is in the second paragraph. The reference is reproduced as it stands. That the indexation covers that amount is a reading, not a statement of the text.","Negative scenario: the subsidies for heritage municipalities and intermunicipal services follow other start dates and base indices.","LR5 improvement 2026-12-23: split from lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3).","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Depot part of the compound record; e1 repeats its e1."},{"type":"DEPENDS_ON","target":"lk-3d025e88-6a6d-4030-a982-7ca43277b72e","evidenceIds":["e1"],"note":"Article 10.1.24 sets the depot subsidy that this paragraph indexes."}]}
```

## lk-cd0315b0-0db0-48e4-8cac-220c44013513

- inputSha256: `178c11b723c8b80fc33b713d2080432bc6aae15b4e40a468c89d5c03861c5960`
- dependencyDigests: `{"lk-055dccd8-5b74-462d-8a48-962287120239": "8e3112aea9bc9ad0011170e55e95292c46a3b6486f75b1f9443139e57e5d18b9"}`
- passages: flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (cited), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd0315b0-0db0-48e4-8cac-220c44013513","kind":"obligation","title":"Recognised heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.36, second paragraph): the heritage agency notifies the applicant in writing of the decision of the minister","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"The heritage agency (agentschap).","evidenceIds":["e1"]},"action":{"text":"Inform the recognised heritage municipality in writing of the decision of the minister on the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The minister has taken the decision meant in the first paragraph of the article.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.36, version 1456004 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no period for this notice: 30 April is the date for the decision of the minister (lk-055dccd8-5b74-462d-8a48-962287120239), not for the notice.","The article does not mention a digital platform or a secured dispatch for this notice; whether another rule allows or requires one was not determined.","Negative scenario: a notice sent after 30 April is not late under this article.","LR5 improvement 2026-12-23: split from lk-d231b7e9-9643-422f-b246-e4b31a0b4164 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d231b7e9-9643-422f-b246-e4b31a0b4164","evidenceIds":["e1"],"note":"Notice by the agency; e1 repeats e2 of the compound record."},{"type":"DEPENDS_ON","target":"lk-055dccd8-5b74-462d-8a48-962287120239","evidenceIds":["e1"],"note":"The notice communicates the decision of the first paragraph."}]}
```

## lk-d1286179-757d-409c-9e0a-ff230dd1732e

- inputSha256: `10e29abb47050463495ff60125cba64fd584966093cfb888fd8feee086179a75`
- dependencyDigests: `{"lk-fe8546b7-f787-439d-8ec8-772d3e421692": "5cb4a06cda970404fcf4a924cfda619ad35b9b046a1d29f4889a07fc36a32eb3"}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1286179-757d-409c-9e0a-ff230dd1732e","kind":"prohibition","title":"Flemish heritage premiums (Government decree Article 11.1.2, third and fourth paragraphs): no cumulation, for the same work or service, of thirteen listed premiums, subsidies and tax benefits, nor of these with a management-agreement payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"1° een erfgoedpremie volgens de standaardprocedure:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"2° een erfgoedpremie via oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"3° een onderzoekspremie;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"5° een premie voor buitensporige opgravingskosten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"6° een projectsubsidie als vermeld in artikel 10.3.2;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"9° een erfgoedpremie volgens de bijzondere procedure;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid"}],"actor":{"text":"The applicant for or beneficiary of the listed premiums, subsidies and tax benefits. The article is written without naming an addressee.","evidenceIds":["e1","e15"]},"action":{"text":"Does not combine, for the same work or the same service, two or more of the benefits listed in the third paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Listed premiums and subsidies: (1) heritage premium under the standard procedure; (2) heritage premium via call; (3) research premium; (4) premium for archaeological pre-investigation with ground disturbance; (5) premium for excessive excavation costs; (6) project subsidy under Article 10.3.2; (9) heritage premium under the special procedure; (10) restoration premium under the Flemish Government decree of 14 December 2001; (11) premium for archaeological investigation of human inhumation remains; (12) premium under a multi-year premium agreement (Article 11.4.1); (13) management subsidy under Article 9 of the Flemish Government decree of 2 February 2024 on Flemish heritage networks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13","e14"]},{"text":"Listed tax benefits: (7) reduction of gift tax under Article 2.8.4.4.1 and (8) reduction of sales duties under Article 2.9.4.2.10 of the Flemish Tax Code of 13 December 2013.","evidenceIds":["e8","e9"]},{"text":"A payment under a management agreement (Article 10.2.1) cannot be cumulated with any of these listed benefits.","evidenceIds":["e15"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 17 of the Flemish Government decree of 3 April 2026 re-inserted point 6 (project subsidy) in the list.","The fourth paragraph (management-agreement payment) does not repeat the words \"for the same work or service\"; whether that limit also applies there is not settled by the text.","Public contributions outside the list stay possible up to the cap in lk-fe8546b7-f787-439d-8ec8-772d3e421692. The cited tax-code articles, the decree of 14 December 2001 and the decree of 2 February 2024 were not read for this record. The separate cumulation rule for operating subsidies (Article 10.1.50) is in lk-02aac12d-12e9-43ee-8f26-25f9a8756907.","Whether the exclusion as amended from 15 April 2026 reaches a project subsidy combined with a premium granted earlier was not determined.","Negative scenario: a heritage premium for roof works and a research premium for a separate study are not excluded by the third paragraph, because they do not concern the same work or service.","LR5 improvement 2026-12-23: recorded as a successor of lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3), which stated the 100% cap without this exclusion.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e1","e15"],"note":"Third and fourth paragraphs of the same Article 11.1.2, which the compound record left out."},{"type":"EXCEPTION_TO","target":"lk-fe8546b7-f787-439d-8ec8-772d3e421692","evidenceIds":["e1","e15"],"note":"Excludes combinations of listed benefits that the permission to co-finance up to 100% of the cost would otherwise allow."}]}
```

## lk-fe8546b7-f787-439d-8ec8-772d3e421692

- inputSha256: `5cb4a06cda970404fcf4a924cfda619ad35b9b046a1d29f4889a07fc36a32eb3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe8546b7-f787-439d-8ec8-772d3e421692","kind":"financial","title":"Flemish heritage premiums (Government decree Article 11.1.2, first and second paragraphs): combined public contributions are capped at 100% of the demonstrated cost, and the premium is reduced when they exceed it","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen."}],"actor":{"text":"The authority that grants and pays the premium. The article uses the passive for the reduction and names only the heritage agency, for the notice.","evidenceIds":["e2","e3"]},"action":{"text":"Works and services may also be financed with other public contributions, but all public contributions together, including any European funds, may not exceed the total demonstrated cost of the works and services carried out. If they do, the premium is reduced until they equal 100% of that cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The reduction applies when it appears that the combined public contributions exceed 100% of the total demonstrated cost.","evidenceIds":["e2"]}],"timing":[{"text":"The agency informs the applicant of the decision to reduce the premium without delay.","evidenceIds":["e3"]}],"quantities":[{"text":"Cap: 100% of the total and demonstrated cost of the works and services carried out, European funds included.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Staying below the cap does not make every combination lawful: the third and fourth paragraphs exclude cumulation of listed benefits for the same work or service (lk-d1286179-757d-409c-9e0a-ff230dd1732e). The beneficiary's duty to disclose other contributions is in lk-aac37896-935b-47f2-91d8-ebbe6003658a.","Article 11.10.5 sets a separate cap, on fixed base costs, for the premium for archaeological pre-investigation with ground disturbance; the relation between the two caps was not determined.","Negative scenario: a premium and a municipal grant that together stay at or below the demonstrated cost lead to no reduction under this rule.","LR5 improvement 2026-12-23: split from lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3); the reduction is stated as an act of the authority, not of the beneficiary.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e1","e2","e3"],"note":"Cap and reduction part of the compound record; the quotations repeat its e1 and the second and third sentences of its e2."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-6fb5d991a06f3a0e0451095f (context by lk-051e04bf-b00b-4802-880d-e3e43179a5ed, lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar.
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoeddepot, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-05a3d3bf92be270be885e6b8 (cited by lk-051e04bf-b00b-4802-880d-e3e43179a5ed, lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (context by lk-051e04bf-b00b-4802-880d-e3e43179a5ed, lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-8b83b95e7963ac2c938c4ffa (context by lk-055dccd8-5b74-462d-8a48-962287120239, lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende onroerenderfgoedgemeente en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-e48568e1fc3795054c9f1cbb (cited by lk-055dccd8-5b74-462d-8a48-962287120239, lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d8de9272c119e2af27b3cfbc (context by lk-055dccd8-5b74-462d-8a48-962287120239, lk-cd0315b0-0db0-48e4-8cac-220c44013513)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.40;
4° de rapporteringsverplichtingen met het oog op de jaarlijkse evaluatie, vermeld in artikel 10.1.41;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
Het agentschap evalueert driejaarlijks de naleving van de samenwerkingsoverkomst op basis van:
1° een tussentijdse evaluatie;
2° een eindevaluatie.
Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van de tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-8fb9997e0e0af8f4e4428df2 (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan.
Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen.
```

### flemish-heritage-government-decree-2014 p-6e303573950ab09ff9096e27 (cited by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-100a217b849bf0c86c184a95 (context by lk-0676a592-0c03-4591-ad6d-10b59a66547b, lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9, lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Een erkende onroerenderfgoedgemeente kan een gemotiveerde aanvraag indienen om de samenwerkingsovereenkomst vervroegd te beëindigen. De aanvraag wordt schriftelijk ingediend bij het agentschap.
De minister neemt een beslissing over de aanvraag binnen een termijn van zestig dagen, die ingaat op de dag nadat de aanvraag is ingediend. Als de samenwerkingsovereenkomst vervroegd beëindigd wordt, loopt ze af op 31 december van het lopende jaar.
```

### flemish-heritage-government-decree-2014 p-dc23f07574d91d4100cc3a14 (cited by lk-0676a592-0c03-4591-ad6d-10b59a66547b, lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9, lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Vanaf 1 januari 2023 wordt de subsidie vermeld in artikel 10.1.24, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
Vanaf 1 januari 2025 wordt de subsidie vermeld in artikel 10.1.38, eerste lid jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2024.
Vanaf 1 januari 2028 wordt de subsidie vermeld in artikel 10.1.10 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar vóór de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.
```

### flemish-heritage-government-decree-2014 p-23f7b6b1cba91cf89d82053b (context by lk-0676a592-0c03-4591-ad6d-10b59a66547b, lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9, lk-c80a9f6e-c292-4ed7-a8f1-ff0d5b214e1c)

```text
Er worden geen premies toegekend voor:
1° werken of diensten aan of in een onroerend goed waarvan de Belgische staat, federale instellingen, andere deelstaten dan de deelstaten, vermeld in punt 2°, andere staten of hun deelgebieden zakelijkrechthouder zijn;
2° werken of diensten aan of in een onroerend goed, eigendom van de Vlaamse overheid;
3° werken of diensten aan of in een onroerend goed, eigendom van een provincie of een autonoom provinciebedrijf.
In afwijking van het eerste lid kunnen wel premies worden toegekend voor werken of diensten aan of in:
1° kathedralen, bisschoppelijke of aartsbisschoppelijke paleizen en seminaries;
2° onderwijsgebouwen;
3° onroerende goederen, in erfpacht gegeven aan de nv Participatiemaatschappij Vlaanderen of in eigendom van de nv Participatiemaatschappij Vlaanderen op voorwaarde dat de geraamde kosten van de beheerswerkzaamheden die voor de toekenning van een premie in aanmerking komen, niet meer bedragen dan een derde van de totale investeringskosten;
4° onroerende goederen, in erfpacht gegeven aan Herita vzw;
5° onroerende goederen, in erfpacht gegeven aan gemeenten;
6° onroerende goederen in het domein Bokrijk;
7° onroerende goederen of erfgoedlandschappen, die uitgevoerd worden door of in opdracht van verenigingen die het herstel en het beheer van een beschermd goed of erfgoedlandschap tot doel hebben, als het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk eraan is toegewezen.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f1d86b3ab59316d60b44535f (cited by lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 90. ( 01/01/2023 - ... )
Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-31655195145a0f4e0b2e61b2 (context by lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 91. ( 01/01/2023 - ... )
De bijkomende subsidiëring voor een intergemeentelijke onroerenderfgoeddienst vermeld in artikel 10.1.10, tweede lid, 3° van het Onroerenderfgoedbesluit van 16 mei 2014, zoals gewijzigd door het besluit van de Vlaamse Regering van 14 december 2018, vervalt vanaf het werkingsjaar dat een of meer onroerenderfgoedgemeenten binnen het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst een subsidie ontvangen op basis van een samenwerkingsovereenkomst zoals vermeld in artikel 10.1.1, eerste lid, 1° van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
...
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-3fefbd5c1433e5fbfad48055 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten die betrekking hebben op de gesubsidieerde activiteiten opgenomen zijn;
2° de nodige bewijsstukken waaruit blijkt dat voldaan is aan de voorwaarden, vermeld in artikel 10.1.17.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als onroerenderfgoeddepot en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (cited by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (context by lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (cited by lk-aac37896-935b-47f2-91d8-ebbe6003658a, lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da, lk-d1286179-757d-409c-9e0a-ff230dd1732e, lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-aac37896-935b-47f2-91d8-ebbe6003658a, lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da, lk-d1286179-757d-409c-9e0a-ff230dd1732e, lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-aac37896-935b-47f2-91d8-ebbe6003658a, lk-d1286179-757d-409c-9e0a-ff230dd1732e, lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (cited by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-ab38dd6a-7d0b-44e0-ac77-6db4d0f9973d, lk-b246d817-93a7-4be9-b3df-a1083740649a)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-government-decree-2014 p-078f045e024698a1f0044d62 (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Als een erkend onroerenderfgoeddepot ophoudt te bestaan of als een erkend onroerenderfgoeddepot zelf te kennen geeft dat het niet meer erkend wil zijn, kan het agentschap een voorstel van beslissing formuleren over de intrekking van de erkenning zonder dat het onroerenderfgoeddepot eerst wordt geschorst. De minister beslist binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het voorstel van beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-e1721cecfcdfce2c634b8190 (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.6, 1°.
Als voor de werken een premie is aangevraagd, wordt de vervaltermijn geschorst zolang de premie niet is toegekend.
```

### flemish-heritage-government-decree-2014 p-ad4bc4e97ba54c7fbfa8d03f (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de kennisgeving van de beslissing in beroep aan de aanvrager.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-b0afb526-f05b-4f88-8345-008994c2bdb5)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-56ef9772534674be67adca13 (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21.
```

### flemish-heritage-government-decree-2014 p-f9373afb163cae12bef081ee (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Als een erkende onroerenderfgoedgemeente fuseert met een of meer gemeenten, wordt de bestaande erkenning als onroerenderfgoedgemeente automatisch overgedragen naar de nieuw gevormde gemeente.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente wil behouden, neemt ze overeenkomstig artikel 3.2.2 in de nieuwe meerjarenplanning op hoe ze uitwerking zal geven aan de Vlaamse beleidsprioriteiten voor het onroerenderfgoedbeleid.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente niet wil behouden, vraagt ze een intrekking overeenkomstig artikel 3.2.13.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-e90ac51bc163a489ac056455 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroepschrift wordt schriftelijk ingediend bij de minister.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift en bevat de volgende gegevens:
1° de datum en het referentienummer van de bestreden beslissing;
2° de datum van aanplakking of de datum van ontvangst van het afschrift van de bestreden beslissing of de mededeling zoals vermeld in artikel 6.3.14.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de stavingsstukken voegen die hij nodig acht. De stavingsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-804b2ba315f47e59f23c364e (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De minister beslist over het beroep binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het beroep.
In het geval het advies van de Commissie wordt ingewonnen, wordt de termijn in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.19.
In voorkomend geval, wordt de termijn vermeld in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.18, tweede lid waarbinnen de beroepsindiener ontbrekende gegevens of documenten moet indienen.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-e49f7b2c659dd07ebfb18f95 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De zakelijkrechthouder of gebruiker van een beschermd goed doet onverwijld en schriftelijk melding van elk schadegeval en in voorkomend geval, van de in nood getroffen maatregelen bij de decentrale diensten van het agentschap.
Een melding bestaat minstens uit de volgende elementen:
1° een beschrijving van het schadegeval;
2° in voorkomend geval, een beschrijving van de genomen consolidatie- en beveiligingsmaatregelen waaruit blijkt dat de aangemelde handelingen tijdelijk en omkeerbaar zijn;
3° de aanwijzing van de precieze plaats van het schadegeval.
Het agentschap stelt een modelformulier ter beschikking op zijn website.
```

### flemish-heritage-government-decree-2014 p-2cfd0e8b0c92fd3ee7f5a1f6 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Met behoud van de toepassing van de bevoegdheden van de Inspectie van Financiën en het Rekenhof is het agentschap belast met het toezicht op de aanwending door de begunstigde van de subsidie die krachtens dit besluit wordt toegekend.
Gemachtigde personeelsleden van de Vlaamse overheid of van het Rekenhof kunnen een controle ter plaatse uitvoeren.
```

### flemish-heritage-government-decree-2014 p-3c0796130eaae9329b26b044 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld. Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-e4739f06d7c97adcce7f7b7f (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
...
```

