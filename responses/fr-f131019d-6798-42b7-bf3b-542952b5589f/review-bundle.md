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
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012

- inputSha256: `54bc58a59930442988e3cabc055d6b701263faabb6eaff605d34f1930904bbc5`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81"}`
- passages: flemish-vlarem-ii-1995/p-3f644a2b520c8a7bb52c4c12 (context), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (cited), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (cited), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context), flemish-vlarem-ii-1995/p-382c93e630ff33f217c011c0 (cited), flemish-vlarem-ii-1995/p-858ab27ae51e32ebd65304e8 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-ee8aba5c441d8fc671e6bfe0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41d58a8b789f870c35028ca0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-950c195b0d9237e9a5be8319 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0bbc5a54af37fc82c64a4410 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012","kind":"obligation","title":"VLAREM II art. 5.17.2.2 § 5 (from 1 June 2015), aerosol stores of rubric 17.1.1: the store is inaccessible to unauthorised persons","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a98b71a80a05bbbdf036b7f4","versionStart":"2015-06-01","quote":"§5. De opslagplaats is ontoegankelijk voor onbevoegden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1642a97111fc44b1195a540","versionStart":"2015-06-01","quote":"ART. 5.17.2.1. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"ART. 5.17.2.5. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:"}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1 (the paragraph is impersonal or passive; the operator is the addressee by context).","evidenceIds":["e2"]},"action":{"text":"Keep the store inaccessible to unauthorised persons.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5.17.2.2 in the version from 1 June 2015.","evidenceIds":["e3"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products had to meet the stricter rules from 1 June 2016 (art. 5.17.2.2 is not among the provisions deferred to 1 June 2018). Art. 5.17.2.5 defers only art. 5.17.2.3 § 3 and art. 5.17.2.4 for stores permitted on 1 June 2015. All these dates have passed.","evidenceIds":["e4","e5"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","Who is 'authorised' is not defined in the article; the operator decides within its own organisation.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the access rule (§ 5).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e1"],"note":"Access part of the compound record. e1, e2, e3, e5 repeat the original's e12, e2, e5, e13."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e2"],"note":"The rule binds only stores classified in rubric 17.1.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e4","e6","e10"],"note":"Arts. 5.17.2.1, 5.17.2.2 and 5.17.2.5 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 260) replaced section 5.17.2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830

- inputSha256: `8c14ea1815c2ee935c170ac9a02a578d156572859fd7d022927276ab977d8af4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (cited), flemish-vlarem-ii-1995/p-fe106e8b12ece199312e89e5 (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830","kind":"deadline","title":"VLAREM II annex 5.17.7, points 2.1 and 2.6 (overfill warning systems, version from 1 January 2025): the overfill warning gives an acoustic signal audible at the filling place (at least 70 dB) when the alarm level (at most 95%) is reached, any visual signal goes out only when the level drops below that degree, an alarm whistle alone is not sufficient, and battery systems need a low-battery alarm; tanks built before 1 January 2025 with only an alarm whistle may be used until 31 December 2027 and the whistle is replaced by 1 January 2028, while private fuel-oil tanks under 5,000 kg built before 2025 may keep a whistle until 31 December 2035","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff39ed8846f1a9ed094d5f6e","versionStart":"2025-01-01","quote":"Het systeem wordt zo ingesteld dat een waarschuwingssignaal hoorbaar (≥ 70 dB) is op de vulplaats als de inhoud van het compartiment of de houder het alarmniveau bereikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff39ed8846f1a9ed094d5f6e","versionStart":"2025-01-01","quote":"Het audiosignaal kan gecombineerd worden met een visueel signaal. Het visuele signaal mag pas doven als het volume in de houder daalt onder de vullingsgraad van maximaal 95% van het nominale waterinhoudsvermogen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff39ed8846f1a9ed094d5f6e","versionStart":"2025-01-01","quote":"Het gebruik van een alarmfluit als waarschuwingssysteem is niet afdoende. Bijkomende voorzieningen om het signaal over te brengen zijn dus vereist in de gevallen waar de vulopening relatief ver verwijderd is van de ontluchtingsleiding."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff39ed8846f1a9ed094d5f6e","versionStart":"2025-01-01","quote":"Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van systemen met batterijen. In een dergelijk geval zal het systeem tegen overvulling uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery)."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Operator of a tank with an overfill warning system, including owners of private heating-oil tanks.","evidenceIds":["e2","e7"]},"action":{"text":"Uses an overfill warning that gives an audible signal of at least 70 dB at the filling place when the alarm level is reached, and replaces a bare alarm whistle by the deadline.","evidenceIds":["e2","e4","e6"]},"conditions":[{"text":"An optional visual signal may only go out when the volume drops below the filling degree of at most 95%.","evidenceIds":["e3"]},{"text":"Battery-powered systems, allowed where no electricity is available, need an audible low-battery alarm.","evidenceIds":["e5"]}],"exceptions":[{"text":"The annex applies to overfill systems built from 1 January 2025; systems built before that date follow annex 5.17.7 as it applied before 1 January 2025, save where the annex provides otherwise (such as the whistle deadlines below).","evidenceIds":["e8","e9"]},{"text":"Tanks built before 1 January 2025 with only an alarm whistle may continue to be used until 31 December 2027.","evidenceIds":["e6"]},{"text":"Private fuel-oil tanks under 5,000 kg built before 1 January 2025 may keep using only an alarm whistle until 31 December 2035.","evidenceIds":["e7"]}],"timing":[{"text":"Whistle replaced by 1 January 2028 (private heating-oil tanks: usable until 31 December 2035); annex version from 1 January 2025.","evidenceIds":["e6","e7","e1"]}],"quantities":[{"text":"At least 70 dB at the filling place; alarm level at most 95%.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The same transitions appear in art. 5.17.4.1.16, 4°, a) (until 31 December 2027, separate proposition), art. 5.6.1.1.10 (lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6) and art. 6.5.1.3 (until 31 December 2035, separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e8","e9"],"note":"Start of the quoted version of annex 5.17.7, shown in its own heading (BIJLAGE 5.17.7). It covers systems built from that date; older systems follow the former annex, unless the annex says otherwise. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7917db3b-d90e-443e-8227-2a0755406212

- inputSha256: `b4a58ae3391ebff00b2ae82b286b769eb0a8595ac5818aae37ee9436ce81de4e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7917db3b-d90e-443e-8227-2a0755406212","kind":"obligation","title":"VLAREM II annex 5.17.7, point 3.1 (collection at loading areas, version from 1 January 2025): the annex names a liquid-tight standing place (plastic membrane, clay layer or equivalent seal under the floor, or liquid-tight joints, liquid-tight concrete, asphalt or resistant coating) as the most suitable means for all loading operations, with the slopes or gutters needed so that all spilled liquids flow to a collection system; collected liquids are removed under the regulations, in particular those on waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering."}],"actor":{"text":"Operator of a tank installation with loading operations (filling tanks or tank vehicles, refuelling at dispensers); the annex is worded in the passive and names no addressee.","evidenceIds":["e2"]},"action":{"text":"Collects spills from loading operations, for which the annex names a liquid-tight standing place draining to a collection system as the most suitable means, and has the collected liquids removed under the waste rules.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Liquid tightness may be obtained with a plastic membrane, a clay layer or an equivalent seal under the floor, or with liquid-tight joints, liquid-tight concrete, asphalt or resistant coating, with slopes or gutters so all spilled liquids flow to a collection system.","evidenceIds":["e2"]},{"text":"Collected liquids are removed under the regulations, especially those on waste.","evidenceIds":["e3"]},{"text":"Point 3.3 adds that the liquid-tight pad has gutters, slopes or raised edges for collecting or draining leaked liquids; alternatives to collection on the pad itself can be a pad connected to a calamity collection or to the internal water treatment.","evidenceIds":["e4"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Point 3.1 is worded as explanation ('Het meest geschikte middel daarvoor is ...'), not as a self-standing duty to use a liquid-tight standing place; the operative duties are in art. 5.6.1.1.10, first subparagraph, 6° (passage p-a4f55eb337eb0996be2c044a) and art. 5.17.4.1.16, first subparagraph, 6° (passage p-6b334ae5b20e77d351934b0b), versions from 1 January 2025, whose points a) and b) require fixed liquid-tight zones with the slopes needed so that all spilled liquids flow to a collection system, and point g) has the operator determine the capacity and set-up of the collection system, in each case taking annex 5.17.7 into account ('rekening houdend met'), and whose point f) requires the collected liquids to be removed under the regulations on waste; those duties are stated in lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a and lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9.","Point 3.1 also discusses calamity collection for the full tanker content in high-risk cases; it was read and not quoted. Relevant to contractors who design or build depot refuelling pads and to companies operating them; the discharge itself is also governed by the water-discharge rules not checked here.","Rainwater on liquid-tight floors (separator or other system) is stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9 and the closing of sewer or surface-water connections during loading in lk-f0438fd5-fba3-4197-8509-d1fc5170b8d5.","LR5 improvement 2026-12-23: split from the compound record lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the liquid-tight standing place with collection and the removal of collected liquids (point 3.1, with the pad features of point 3.3). Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) noted that the referring articles are archived, the limitation now names arts. 5.6.1.1.10 and 5.17.4.1.16, 6° and the records that state them; the stated rule is unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b","evidenceIds":["e2"],"note":"Atomic successor: liquid-tight loading area with collection (point 3.1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the quoted version of annex 5.17.7, shown in its own heading (BIJLAGE 5.17.7). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a097bd0-d663-42c4-8511-5d5734b0454d

- inputSha256: `a17624f35dff42930f65b47e1980c03e8918ef6045b718efa27435be198a1bda`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (context), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (cited), flemish-vlarem-ii-1995/p-e8581e719ec0d3b64d2748f7 (context), flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a097bd0-d663-42c4-8511-5d5734b0454d","kind":"deadline","title":"VLAREM II annex 5.17.3 (permanent leak-detection systems, version from 1 January 2025): a permanent leak-detection system monitors the tank continuously and gives a signal that is both acoustic and visual and perceptible where people are present or supervision is ensured; sight glasses, floats and expansion vessels are not permanent leak detection; battery systems where no electricity is available need a low-battery alarm; systems built before 1 January 2025 giving only an acoustic or only a visual signal may be used until 31 December 2027 and are replaced by 1 January 2028, or for private fuel-oil tanks under 5,000 kg until 31 December 2035 and replaced by 1 January 2036","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.3. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5bef836f6ddc9fc88b4faa5","versionStart":"2025-01-01","quote":"Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery)."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage."}],"actor":{"text":"Operators of tanks with a permanent leak-detection system (classified tanks and private heating-oil tanks).","evidenceIds":["e2","e4","e9"]},"action":{"text":"Uses permanent leak detection that continuously monitors the tank and gives an acoustic and visual leak signal perceptible where people are present or supervision is ensured, and replaces older single-signal systems by the deadline.","evidenceIds":["e2","e8","e9"]},"conditions":[{"text":"A sight glass and similar systems (floats, expansion vessels) do not count as permanent leak detection.","evidenceIds":["e3"]},{"text":"Besides the operator's constant supervision, the working of the system is part of the compulsory periodic inspection by the experts.","evidenceIds":["e4"]},{"text":"Where no electricity is available, a battery system may be used if it has an audible low-battery alarm.","evidenceIds":["e5"]}],"exceptions":[{"text":"Systems built before 1 January 2025 follow the former annex 5.17.3, except for the acoustic or visual signal rules.","evidenceIds":["e7"]}],"timing":[{"text":"Single-signal systems built before 1 January 2025: usable until 31 December 2027, replaced by 1 January 2028.","evidenceIds":["e8"]},{"text":"Private fuel-oil tanks under 5,000 kg: single-signal systems usable until 31 December 2035, replaced by 1 January 2036.","evidenceIds":["e9"]},{"text":"The annex applies to systems built from 1 January 2025; annex version from 1 January 2025.","evidenceIds":["e6","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.3 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: annex 5.17.3 begins inside a passage mechanically labelled 'Art. 6.5.7.2'. The remaining annex text on construction control, prototype inspections and gas or groundwater leak detection outside the tank was read and not turned into propositions (it addresses builders and experts).","For heating installers and depot managers this gives two dated replacement deadlines (1 January 2028 and 1 January 2036) that Flie could show as office reminders on recorded tanks, never as a compliance verdict.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e6","e7"],"note":"Start of the quoted version of annex 5.17.3, shown in its own heading (BIJLAGE 5.17.3). It covers systems built from that date; older systems follow the former annex, except for the rules on the signal and unless the annex says otherwise. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2

- inputSha256: `e1fe16059a34bf311a956467d499fda96c30bac0db3a3c1388aeca8eeb590f9a`
- dependencyDigests: `{"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712": "aa1b44360d83e2c51e40df892f655cf77197502a460034c18cdf0f7d257e7942", "lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-8e012a4dc4b62d959ec8faaf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 2, second sentence, 3° (installations of rubric 12; version from 12 December 2022): for a PCB or PCT transformer that may still be used, all materials contaminated with PCBs or PCTs, including cleaning rags and work clothing, are taken to an installation for the disposal of hazardous waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.\n1° | ...\n2° | meer dan 1000 kVA | 2 | T"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that uses a transformer containing PCBs or PCTs which the § 2 exception keeps in use.","evidenceIds":["e2","e4","e8"]},"action":{"text":"Has all materials contaminated with PCBs or PCTs, including cleaning rags, work clothing and the like, taken to an installation for the disposal of hazardous waste.","evidenceIds":["e9"]},"conditions":[{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1); rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2).","evidenceIds":["e4","e6"]},{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Applies only to transformers containing PCBs or PCTs that the exception of § 2, first sentence, keeps in use: those that may still be used under VLAREMA art. 5.2.8.5 § 2 (stated in lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712, including that the 31 December 2025 removal date of that paragraph has passed). For them the rules of § 1 continue to apply and the § 2 conditions apply in addition.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The classification list is annex 1 of VLAREM II; its archived rubric 12.2 (version from 3 November 2026, quoted from the VLAREM II consolidation) classifies the use of transformers with an individual nominal power of more than 1000 kVA in class 2 (12.2, 2°); 12.2, 1° is shown as \"...\" (no entry) and mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2 (also stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). Rubric 12 also covers electricity production (12.1) and other installations; whether a transformer forming part of such an installation falls under chapter 5.12 was not established. Transformers of 100 kVA to 1000 kVA, and mobile site transformers of 100 kVA or more, fall under Part 6, chapter 6.13 (art. 6.13.1.1, 1° and 2°), which has its own PCB rules in art. 6.13.2.2 (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3); whether a given transformer is classified was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","Not archived or read: the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs, which applies alongside (art. 5.12.0.2 § 1, opening words). \"Toezichthouder\" is rendered as the supervising officer; who that is for a given installation was not checked.","VLAREMA's PCB provisions (articles numbered 5.2.8.x; only arts. 5.2.8.5 to 5.2.8.7 were read for this record) may apply alongside; they are not stated here. Which installations are permitted to dispose of hazardous waste was not checked.","For Flie: relevant only to a company that operates a classified transformer at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker. The PCB content of a given transformer is a fact Flie cannot establish.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w6-r2c-fix): atomic successor of lk-2c7c762d-bb23-4f66-bad4-284f64ad022f, split because the blind final review run-lr5-opus-w6-r2b-fin-a raised for the parallel record lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 (art. 6.13.2.2) a MAJOR ATOMICITY finding (the five § 2, 1° to 5° obligations bundled with the ban), which the orchestrator applied to this record of the same structure. This successor holds § 2, second sentence, 3° (disposal of contaminated materials) only. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c7c762d-bb23-4f66-bad4-284f64ad022f","evidenceIds":["e8","e9"],"note":"Atomic successor for § 2, second sentence, 3° (disposal of contaminated materials)."},{"type":"DEPENDS_ON","target":"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712","evidenceIds":["e7","e8"],"note":"The § 2 conditions apply only to the PCB or PCT transformers that the § 2 exception to the ban keeps in use; the ban and its exception are stated in the target."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e9","e5","e10"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9

- inputSha256: `51af5750e269befbf1e60ae6e0e4368d8653b15cf13dd7ef5d51f2adfed00d13`
- dependencyDigests: `{"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (context), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 1, 3° (installations of rubric 12; version from 12 December 2022): the room housing a transformer has walls with fire resistance EI 60 (except partition walls bordering the open air, floors and ceilings or roofs) and inner doors and windows of EI1 30 with an automatic closing mechanism that may not be blocked open; not for transformers placed in the open air or in closed metal cabinets","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:\na) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;\nb) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn."},{"id":"e8","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that has transformers.","evidenceIds":["e2","e4"]},"action":{"text":"Builds the room in which a transformer is placed with walls of fire resistance EI 60 and inner doors and windows of EI1 30 with an automatic closing mechanism, not blocked in the open position.","evidenceIds":["e6"]},"conditions":[{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1).","evidenceIds":["e4"]},{"text":"The EI 60 requirement does not cover partition walls bordering the open air, floors, and ceilings or roofs.","evidenceIds":["e6"]}],"exceptions":[{"text":"The room requirements (§ 1, first paragraph, 3°) do not apply to transformers placed in the open air or in closed metal cabinets.","evidenceIds":["e7"]},{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The archived copy of the list states that mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 (stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7); the lower threshold of rubric 12.2, 1° is shown only as \"...\" in the extraction, and rubrics 12.1 to 12.6 were not read in full here. Whether a given transformer or shunt reactor is classified in rubric 12, or falls instead under art. 6.13.1.1 and art. 6.13.2.2 (lk-222bbab8-d91c-4b3c-afc5-14136ee818d9), was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","The text names transformers only, not shunt reactors, for the room requirements. The test methods behind EI 60 and EI1 30 were not read. A remaining PCB transformer has further room rules in § 2, 1° (successor lk-2c7c762d-bb23-4f66-bad4-284f64ad022f).","For Flie: relevant only to a company that operates a classified transformer or shunt reactor at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind final reviews run-lr5-opus-w6-92482-fin-a and -b): split from lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b, which joined the PCB/PCT prohibition of art. 5.12.0.2 § 1, 1° with its § 2 regime and the three construction obligations of § 1, 2° to 4°; this record states art. 5.12.0.2 § 1, 3° with its open-air and metal-cabinet exception only, with the chapter scope, the rubric 12.2 site exclusion and the transitional rules. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b","evidenceIds":["e1","e3"],"note":"Successor of the compound record for one rule of art. 5.12.0.2, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e6","e5","e8"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b

- inputSha256: `20f891a924494cbb6561994321fbc5748cd15ef8f1fccd9eb6e2f2fb88910a38`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2ff500f71fd29374388142db (context), flemish-vlarem-ii-1995/p-34c43b57ae46c4c0caa471a7 (cited), flemish-vlarem-ii-1995/p-e8d0cdb7ae3a028883335b40 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (cited), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (context), flemish-vlarem-ii-1995/p-86de77c570fa47688dc2326d (context), flemish-vlarem-ii-1995/p-58ad85b3ac3610b519ef8cfa (cited), flemish-vlarem-ii-1995/p-730eea7dc5bed550167596f4 (context), flemish-vlarem-ii-1995/p-23cc1964ce7ca265c4f43d87 (cited), flemish-vlarem-ii-1995/p-be96e555d611d86abacb6723 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-ba62371d28f362b42bdc4d58 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d01a909bb3d0d15b0cda6cb9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-1cb3c5d0cd053e7b65ec7c94 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-85f6517688a5a531b5306ddc (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-09fd58a5802b03bb7786899f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-e6ea065d3c39bed7fb75eb40 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8cee1edb789f876b9c1a1b87 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8fcb5461c60195d54e4513d3 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-027b04894b0dd4a6daf91966 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-544ffc15394df425c773ef1d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-5eff89dbc8ef7b062ace512d (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-f16f9355b0aa94e23ea98289 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b","kind":"obligation","title":"VLAREM II arts. 5.17.4.2.2 § 2 and 5.17.4.3.5 § 2 (stores of dangerous liquids, rubric 17, versions from 1 January 2025): near the filling opening and the manhole of an underground tank, and near the filling opening and in a clearly visible place on an above-ground fixed tank, the tank number, the name or code of the stored liquid, the hazard pictograms and the water capacity are marked clearly legibly; not for group 2 stores intended exclusively for heating buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34c43b57ae46c4c0caa471a7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ec21e11a4ba8fa5d05b60e3","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDe aanduidingen moeten duidelijk leesbaar zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ec21e11a4ba8fa5d05b60e3","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58ad85b3ac3610b519ef8cfa","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.5. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23cc1964ce7ca265c4f43d87","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23cc1964ce7ca265c4f43d87","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34c43b57ae46c4c0caa471a7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.2. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58ad85b3ac3610b519ef8cfa","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.5. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d01a909bb3d0d15b0cda6cb9","quote":"§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDe aanduidingen moeten duidelijk leesbaar zijn.\nDeze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-09fd58a5802b03bb7786899f","quote":"§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDeze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-8fcb5461c60195d54e4513d3","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e13","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-5eff89dbc8ef7b062ace512d","versionStart":"2025-01-01","quote":"In artikel 5.17.4.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"Operator of a classified store of dangerous liquids with underground or above-ground fixed tanks.","evidenceIds":["e2","e5"]},"action":{"text":"Marks each tank clearly legibly with its number, the name or code of the stored liquid, the hazard pictograms and its water capacity.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Underground tanks: near the filling opening and near the manhole.","evidenceIds":["e2"]},{"text":"Above-ground fixed tanks: near the filling opening and in a clearly visible place on the tank.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not applicable to stores of group 2 dangerous liquids intended exclusively for heating buildings.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.2 and 5.17.4.3.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","Paragraph 1 of both articles (identification plate under annex 5.17.2, p-e8d0cdb7ae3a028883335b40 and p-730eea7dc5bed550167596f4) was read as context and not quoted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"],"note":"§ 2 of arts. 5.17.4.2.2 and 5.17.4.3.5 applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 271) replaced section 5.17.4. The versions from 1 January 2025 only replaced § 1 (decree of 6 September 2024, arts. 32 and 46). Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Arts. 5.17.4.2.12 § 1 and 5.17.4.3.20 § 1 exempt tanks first classified from 1 June 2015 from the construction and installation rules; whether that includes these markings is not stated in the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7ded26e6-1205-440e-9693-78943f3b85bb

- inputSha256: `5ccd2409c7aef2d4710a6564c591671e5e77213baf60e5169e6f58a77ce0fa88`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (cited), flemish-vlarem-ii-1995/p-c26f9bfb08b51290131f44b3 (cited), flemish-vlarem-ii-1995/p-a209d0c092ca5b2359008444 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ded26e6-1205-440e-9693-78943f3b85bb","kind":"obligation","title":"VLAREM II art. 5.17.4.1.5, § 1 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): without prejudice to further provisions, the necessary precautions are taken to prevent products from coming into contact where dangerous chemical reactions, harmful or dangerous gases or vapours, explosions or fires could result; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26f9bfb08b51290131f44b3","versionStart":"2015-06-01","quote":"§1. Met behoud van de toepassing van verdere bepalingen worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26f9bfb08b51290131f44b3","versionStart":"2015-06-01","quote":"1° gevaarlijke chemische reacties kunnen plaatsvinden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26f9bfb08b51290131f44b3","versionStart":"2015-06-01","quote":"2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26f9bfb08b51290131f44b3","versionStart":"2015-06-01","quote":"3° producten samen ontploffingen of branden kunnen veroorzaken."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4); the article is worded passively.","evidenceIds":["e1","e5"]},"action":{"text":"Takes the necessary precautions to prevent products from coming into contact where that could cause dangerous chemical reactions, form harmful or dangerous gases and vapours, or cause explosions or fires.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]},{"text":"Applies without prejudice to further provisions.","evidenceIds":["e5"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa; passages: p-c26f9bfb08b51290131f44b3 (§ 1), p-34afae6c34865232b4f3d09c (heading), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Transitional rules: art. 5.17.4.1.5 has no transitional provision of its own in the archive. The existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 (distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point do not apply to existing tanks) concern tanks; whether they reach this article was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found bundled the separately amendable duties of art. 5.17.4.1.5, §§ 1 to 4 and omitted the scope and exclusions of arts. 5.17.4.1.1 and 5.17.4.1.2; this record states § 1 (prevention of dangerous contact). Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: Flie can at most record the storage, the classification typed by the office and related documents and show this condition as advice; it must not decide that a storage complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.5, § 1 (prevention of dangerous contact)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the version printed in the Codex Vlaanderen text for arts. 5.17.4.1.1, 5.17.4.1.2 and 5.17.4.1.5. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. An earlier version may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8244915a-0973-4c95-b75b-19714b0b9aae

- inputSha256: `b54854d58e480392b02e70cdeffca4cebab4c23c5392ec05b19d83a39281dd5e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9c68a88d9cea30c73006e2d3 (context), flemish-vlarem-ii-1995/p-750236ff5f2b8dee08f70630 (cited), flemish-vlarem-ii-1995/p-cbfc430e2c902a8a0c32d1e8 (cited), flemish-vlarem-ii-1995/p-a50cd0925ee0d97214a0d924 (cited), flemish-vlarem-ii-1995/p-4e3534c3e386bb1d38bda779 (cited), flemish-vlarem-ii-1995/p-1524a422b23409276a8da767 (cited), flemish-vlarem-ii-1995/p-4ac059135bd19e5b76dfd2f8 (cited), flemish-vlarem-ii-1995/p-17ad8f1c1312123afe34ba72 (cited), flemish-vlarem-ii-1995/p-92a7c87585a78ce829ca8453 (cited), flemish-vlarem-ii-1995/p-b75514443a3149d861ad426f (context), flemish-vlarem-ii-1995/p-9ceee4b8fe924e42f3987f26 (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8244915a-0973-4c95-b75b-19714b0b9aae","kind":"prohibition","title":"Stores of dangerous solids and liquids, ignition and fire prevention (VLAREM II art. 5.17.4.1.7): measures such as earthing prevent dangerous electrostatic charges when storing or handling GHS01 or GHS02 products (not for category 3 flammable liquids with a flash point above 55 °C); rooms are heated only by appliances that sufficiently prevent fire and explosion; in storage rooms no work with open fire or spark-producing tools except maintenance or repair with precautions and written instructions drawn up or approved by the prevention adviser or the operator, no smoking with the ban posted on and in the rooms; near tanks, pumps, pipes, dispensers, filling points and tanker unloading points within the zoned areas of the zoning plan no smoking, fire or combustible storage; no spark-producing shoes or clothing in non-public places; no GHS02 liquids or solids where technological heat can exceed 40 °C; the bans are shown by regulatory safety pictograms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a50cd0925ee0d97214a0d924","versionStart":"2015-06-01","quote":"§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"de verplichting tot het aanbrengen van het voorgeschreven pictogram \"rookverbod\" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-92a7c87585a78ce829ca8453","versionStart":"2015-06-01","quote":"§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ac059135bd19e5b76dfd2f8","versionStart":"2015-06-01","quote":"§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids (section 5.17.4) and the persons working there; for the 40 °C rule also the operator of an installation of chapter 5.12 (electricity).","evidenceIds":["e1","e12"]},"action":{"text":"Prevents electrostatic charges and ignition sources, and keeps the smoking, fire, hot-work and storage bans in storage rooms and zoned areas.","evidenceIds":["e2","e5","e6","e8"]},"conditions":[{"text":"Hot work (open fire or spark-producing tools) in storage rooms only for maintenance or repair, with the necessary precautions and written instructions drawn up or approved by the prevention adviser or the operator or its appointee.","evidenceIds":["e5"]},{"text":"No smoking in storage rooms; the ban is posted legibly or by pictogram on the outside of the access doors and inside.","evidenceIds":["e6"]},{"text":"Within the zoned areas of the zoning plan under the AREI: no smoking, fire or combustible storage above or near tanks, pumps, pipes, dispensers, filling points and the tanker unloading point.","evidenceIds":["e8"]},{"text":"In places not open to the public, no shoes or clothing that can cause sparks.","evidenceIds":["e9"]},{"text":"Storage rooms are heated only by appliances whose placement and use sufficiently prevent fire and explosion risks.","evidenceIds":["e4"]},{"text":"The bans of § 4 are made clear by regulatory safety pictograms, where such pictograms are available.","evidenceIds":["e13"]}],"exceptions":[{"text":"The antistatic duty does not apply to category 3 flammable liquids with a flash point above 55 °C.","evidenceIds":["e3"]},{"text":"The 'no smoking' pictogram need not be posted on each room when it is at the company entrance and the ban covers the whole company.","evidenceIds":["e7"]}],"timing":[{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e12"]}],"quantities":[{"text":"No GHS02 products where technological heat can raise the temperature above 40 °C.","evidenceIds":["e10","e11"]}],"limitations":["Research packages rq-96ec6cf8900651f4fed0b67f95dd046e, rq-524b49bd205ec486db0d371458ea444f (flemish-vlarem-ii-1995). Assigned passages p-1524a422b23409276a8da767, p-17ad8f1c1312123afe34ba72, p-4e3534c3e386bb1d38bda779, p-750236ff5f2b8dee08f70630, p-92a7c87585a78ce829ca8453, p-cbfc430e2c902a8a0c32d1e8; context passages p-a50cd0925ee0d97214a0d924.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.7 and 5.12.0.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Parallel rule for liquid fuels without GHS02 (rubric 6.4, chapter 5.6): lk-1c56c10c-1a84-4bcf-b455-712f2840d74d (P1-077, art. 5.6.1.1.5); not a duplicate, as the scope differs.","Art. 5.17.4.1.7 § 2 (heating of storage rooms) is context passage p-a50cd0925ee0d97214a0d924; § 5 (the bans of § 4 are shown by regulatory safety pictograms where available, context passage p-4ac059135bd19e5b76dfd2f8) was read and not quoted. Art. 5.12.0.5 § 1 (chapter 5.12, electricity installations) repeats the 40 °C rule and is cited only for that point; chapter 5.12 itself was not researched.","Hot work in a fuel or chemical store needs written instructions drawn up or approved by the prevention adviser, the operator or its appointee: this overlaps with the hot-work permit practice of the Code of Well-being at Work, which was not compared here.","For Flie: a work order for maintenance or repair in a customer's or own fuel store could ask the office to attach the written hot-work instructions, as advice and never as a block. Worker screens stay unchanged unless the company turns such a note on.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e14","e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text for arts. 5.17.4.1.7 and 5.12.0.5. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only later: art. 5.17.4.1.7 § 1 from 1 June 2018 and the other paragraphs from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. An earlier version may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82c31c7a-ad79-4481-bfc1-944cba797ec0

- inputSha256: `a3391919590db2af26a50548b93ec632cd07bc0bb1d08bc8c211bc90adc7e77e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-41115bdcce1ec5d14a90605f (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-52c1f0d87a850dffd41d6220 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-4c4816cc0537a910d400a534 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82c31c7a-ad79-4481-bfc1-944cba797ec0","kind":"prohibition","title":"VLAREM II art. 5.17.3.1.2 § 3, 2° (rubric 17.1.2; rooms or places where GHS02 group 1 gases are produced, stored or handled): smoking is prohibited; the ban is indicated on the outside of the access doors and inside the rooms, or, where the room or place lies within a larger smoke-free zone, at all entrances to that zone","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-44f7b0b850bf80cba58b0d57","quote":"2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;"},{"id":"e8","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-52c1f0d87a850dffd41d6220","versionStart":"2019-10-01","quote":"In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee, for the rooms or places where GHS02 group 1 gases are produced, stored or handled. VLAREM II conditions bind the operator; workers, drivers and contractors are concerned only as persons whose conduct the operator must control.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure that nobody smokes in those rooms or places and indicate the smoking ban on the outer wall of the access doors and inside the rooms.","evidenceIds":["e3"]},"exceptions":[{"text":"The ban need not be indicated at the room or place if it lies within a larger smoke-free zone; the ban is then indicated at all entrances to that smoke-free zone.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","The pictogram duty of the last subparagraph of § 3 (presence of the gases and the smoking and fire bans) is in lk-8565c57f-9326-4f4d-88d4-426bc800196e; for portable-receptacle stores art. 5.17.3.2.9 §§ 2-3 adds its own smoking ban and pictograms (lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564).","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the § 3, 2° smoking ban and how it is indicated. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 3, 2° (smoking ban and its indication)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"The ban of art. 5.17.3.1.2 § 3, 2° applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. The version from 1 October 2019 (decree of 3 May 2019, art. 135) only changed one word in § 3, 4°. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87

- inputSha256: `4d966e298daab6406ebae3786a25fa08885d5075eb0258fdbe4e0c85a5eed421`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-85fb285e0fb4d786b5312277 (context), flemish-vlarem-ii-1995/p-33beaf826a54583fdf10ff9f (cited), flemish-vlarem-ii-1995/p-6f2ecc89c0ac40b86ad29b4e (cited), flemish-vlarem-ii-1995/p-08b62cfac12bd7ac69a5bac0 (cited), flemish-vlarem-ii-1995/p-795791dc6947cbee9fcb35ee (cited), flemish-vlarem-ii-1995/p-061c1eacd77b1e4a7d9def53 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87","kind":"obligation","title":"VLAREM II art. 5.17.3.2.5 (open stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): the floor is of resistant material impermeable to soil-polluting gases and keeps the containers stable; where heavier-than-air gases of group 1, group 2, group 3 (except non-refrigerated gases marked, besides GHS04, only by GHS03) or refrigerated group 4 gases are stored, the floor is nowhere below the adjoining ground and has no openings, cavities or gutters (rainwater drains with a hydraulically operated shut-off or equivalent excepted), also within the separation-distance zone; any roof over a store with group 1 gases is non-combustible and at most 20 % translucent self-extinguishing material","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33beaf826a54583fdf10ff9f","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33beaf826a54583fdf10ff9f","versionStart":"2015-06-01","quote":"Bouw van de open opslagplaatsen"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f2ecc89c0ac40b86ad29b4e","versionStart":"2015-06-01","quote":"§1. De vloer van de open opslagplaats bestaat uit een weerstandbiedend en voor bodemverontreinigende gassen ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-08b62cfac12bd7ac69a5bac0","versionStart":"2015-06-01","quote":"§2. De vloer van de opslagplaats, waar gassen van groep 1, groep 2, groep 3 -met uitzondering van niet-diepgekoelde gassen, die naast gevarenpictogram GHS04, enkel en alleen gekenmerkt worden door gevarenpictogram GHS03 – of diepgekoelde gassen van groep 4 worden opgeslagen met een soortelijk gewicht groter dan dat van lucht, mag over zijn hele oppervlakte niet lager liggen dan het belendende terrein en mag noch openingen noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-08b62cfac12bd7ac69a5bac0","versionStart":"2015-06-01","quote":"Deze voorschriften gelden eveneens binnen de zone afgebakend door scheidingsafstanden, vermeld in artikel 5.17.3.2.4."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-795791dc6947cbee9fcb35ee","versionStart":"2015-06-01","quote":"§3. Als de open opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33beaf826a54583fdf10ff9f","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.5. (vanaf 2015-06-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"}],"actor":{"text":"The operator of an open store of an installation of rubric 17.1.2.1 (dangerous gases in portable containers).","evidenceIds":["e1","e2","e7","e8"]},"action":{"text":"Builds the floor and any roof of the open store as prescribed.","evidenceIds":["e3","e4","e6"]},"conditions":[{"text":"Floor: resistant material, impermeable to soil-polluting gases, laid so that the containers are stable.","evidenceIds":["e3"]},{"text":"Where the gases listed in § 2 with a specific gravity greater than that of air are stored (group 1, group 2, group 3 except non-refrigerated gases marked, besides GHS04, only by GHS03, and refrigerated group 4 gases), the floor is over its whole surface not lower than the adjoining ground and has no openings, cavities or gutters; this also applies within the zone bounded by the separation distances of art. 5.17.3.2.4.","evidenceIds":["e4","e5"]},{"text":"If the open store contains group 1 gases (gases marked with hazard pictogram GHS02, art. 5.17.3.1.1 § 4), any roof is built of non-combustible materials and consists of at most 20 % translucent, self-extinguishing material.","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"Openings for the discharge of rainwater are allowed in the floor of § 2 if a hydraulically operated shut-off valve or equivalent equipment is provided.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Roof: at most 20 % translucent self-extinguishing material.","evidenceIds":["e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.5 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified, and in which class, is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2. Art. 3.2.3.3 makes existing storage of dangerous products meet the stricter provisions relating to the CLP adaptation from 1 June 2016 where running permit conditions are less strict (no article of subsection 5.17.3.2 is in its 1 June 2018 list), and art. 3.2.3.2 keeps stricter running conditions in force. Whether this article is such a CLP-adaptation provision for a given store, and whether other transitional rules exist, was not established and stays unknown.","Which gases are heavier than air, and the group of a given gas, follow the product's classification; Flie must not classify a gas itself.","For Flie: a company's depot cylinder store is the operator's installation; Flie can at most show this rule as advice next to the depot record the office keeps (classification, permit reference, expert certificates). Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-3ddd2dff-ede9-4733-8c31-a435c88180b5, which bundled five separately amendable articles of subsection 5.17.3.2 (arts. 5.17.3.2.2 and 5.17.3.2.5 to 5.17.3.2.8); this record states art. 5.17.3.2.5 only, with its scope and the transitional rules. The original keeps its text and history.","Research package rq-ae972fa64189d2e143722ade5af75d27 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3ddd2dff-ede9-4733-8c31-a435c88180b5","evidenceIds":["e1","e3","e4","e6"],"note":"Successor of the compound original for one article, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e13","e14","e15","e10","e12","e16","e17"],"note":"Arts. 5.17.3.1.1, 5.17.3.2.1 and 5.17.3.2.5 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 265) replaced section 5.17.3. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule. Stricter running conditions stay in force (art. 3.2.3.2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c

- inputSha256: `aa365fd48f5fbcf46747b06d569dff98d0cfa88fd9ade534e8284a5c50b077ef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e97fbcab68be4500a9040df6 (context), flemish-vlarem-ii-1995/p-27ddae99831f2ceaf0d166c7 (cited), flemish-vlarem-ii-1995/p-9fa488ce669974468b0ae124 (context), flemish-vlarem-ii-1995/p-9fd6eb51f9a03d2f66c0ed78 (context), flemish-vlarem-ii-1995/p-fe5f12546ef3572901e53383 (cited), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (cited), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-ce8f2b2051cc7022bf69bc11 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-7a7c87876183d2c8dbb13b10 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-9ef4d3a1a128d945bf279421 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-485165e911da62258f8a7326 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c","kind":"obligation","title":"VLAREM II art. 6.2.2.1.2 §§ 3-4 (part 6, version from 8 April 2025): complete separation of waste water and rainwater from roofs and paved surfaces is required when a separate sewer is (re)built, unless the implementation plan states otherwise, and for buildings existing before 1 February 2005 only if no pipes under or through the building are needed; rainwater is disposed of in decreasing priority by collection for reuse, infiltration on own land, buffering with delayed discharge to surface water or an artificial rainwater drain, and discharge into the street's rainwater pipe, and into the public sewer only when best available techniques allow none of these","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe5f12546ef3572901e53383","versionStart":"2025-04-08","quote":"§3. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in het uitvoeringsplan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe5f12546ef3572901e53383","versionStart":"2025-04-08","quote":"Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd. Onder bestaande gebouwen worden hier de gebouwen bedoeld die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet gevat worden door deze verordening."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09787f3f20b4f9d28d51b5c5","versionStart":"2025-04-08","quote":"§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e6","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-7a7c87876183d2c8dbb13b10","versionStart":"2019-10-01","quote":"In artikel 6.2.2.1.2, § 3, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden \"in een gesloten bebouwing\" opgeheven."},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0927fee846853838b956c29c","versionStart":"2025-09-26","quote":"In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:"}],"actor":{"text":"Owner or operator of a building or site whose waste water and rainwater are discharged under part 6 (and the contractor building its drainage).","evidenceIds":["e2","e4"]},"action":{"text":"Separates waste water and rainwater when a separate sewer is laid or relaid and disposes of rainwater in the stated order of priority.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Priority order: (1) collection for reuse; (2) infiltration on own land; (3) buffering with delayed discharge into surface water or an artificial rainwater drain; (4) discharge into the street's rainwater pipe (RWA); public sewer only if best available techniques allow none of these.","evidenceIds":["e4"]}],"exceptions":[{"text":"The implementation plan (uitvoeringsplan) may provide otherwise.","evidenceIds":["e2"]},{"text":"Existing buildings (built before 1 February 2005, entry into force of the regional regulation of 1 October 2004, or not covered by it) must separate only if no pipes have to be laid under or through the building.","evidenceIds":["e3"]}],"timing":[{"text":"Separation becomes due when a separate sewer is laid or relaid; article version from 8 April 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.2.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Part 6 of VLAREM II holds the general conditions for non-classified installations. Section 6.2.2 applies to the discharges listed in art. 6.2.2.1.1 (domestic wastewater, non-polluted rainwater and non-polluted dewatering water) in municipalities with a definitively adopted zoning plan (lk-a0aeede0-3e44-43cd-99b8-f90a41631124); this was read from the archived consolidation, not the authentic Gazette text.","The regional rainwater regulation (hemelwaterverordening) and municipal rules, which govern new construction in more detail, are not part of this source. Related: lk-7016b71a-2f4a-42a2-af92-000000000035 (ban on rainwater in the public sewer, different passage).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e2","e3","e4","e5","e6","e7"],"note":"§§ 3 and 4 have their quoted wording from 1 October 2019, when the decree of 3 May 2019 (art. 182) removed the words 'in een gesloten bebouwing' from § 3, second paragraph. The version from 8 April 2025 only replaced § 5 (decree of 21 June 2024, art. 47, which lists no other amendment after 3 May 2019). An earlier version applied before 1 October 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84261dc1-fba2-4eb2-9771-cb275b282465

- inputSha256: `25cec88cd9f00a47912ec686712ba5de38c9480c4da541f75df78816634b23b8`
- dependencyDigests: `{"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712": "aa1b44360d83e2c51e40df892f655cf77197502a460034c18cdf0f7d257e7942", "lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-8e012a4dc4b62d959ec8faaf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84261dc1-fba2-4eb2-9771-cb275b282465","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 2, second sentence, 1° (installations of rubric 12; version from 12 December 2022): a PCB or PCT transformer that may still be used is placed only in the open air or in a dedicated fire-proof room, with no PCB-free transformers in that room unless separated by an EI1 30 partition, the text \"Opgelet: pcb-houdende transfo\" (or the regulatory pictograms) in letters at least 8 cm high on the outside of the access door(s) and in the room, and ventilation through an EI60 grille; in closed electrical rooms alternative measures with equivalent safety guarantees may be taken","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.\n1° | ...\n2° | meer dan 1000 kVA | 2 | T"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: \"Opgelet: pcb-houdende transfo\". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that uses a transformer containing PCBs or PCTs which the § 2 exception keeps in use.","evidenceIds":["e2","e4","e8"]},"action":{"text":"Places the transformer only in the open air or in a fire-proof room intended for that purpose; places no transformers without PCBs or PCTs in that room unless a fire-resisting partition of EI1 30 separates the transformers; puts the text \"Opgelet: pcb-houdende transfo\" in clearly legible letters at least eight centimetres high on the outside of the access door(s) and in the room (or the regulatory pictograms instead); and ventilates the room through a ventilation grille of EI60.","evidenceIds":["e9"]},"conditions":[{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1); rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2).","evidenceIds":["e4","e6"]},{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Applies only to transformers containing PCBs or PCTs that the exception of § 2, first sentence, keeps in use: those that may still be used under VLAREMA art. 5.2.8.5 § 2 (stated in lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712, including that the 31 December 2025 removal date of that paragraph has passed). For them the rules of § 1 continue to apply and the § 2 conditions apply in addition.","evidenceIds":["e7","e8"]},{"text":"In closed electrical rooms alternative measures may be taken provided they offer equivalent safety guarantees.","evidenceIds":["e9"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The classification list is annex 1 of VLAREM II; its archived rubric 12.2 (version from 3 November 2026, quoted from the VLAREM II consolidation) classifies the use of transformers with an individual nominal power of more than 1000 kVA in class 2 (12.2, 2°); 12.2, 1° is shown as \"...\" (no entry) and mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2 (also stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). Rubric 12 also covers electricity production (12.1) and other installations; whether a transformer forming part of such an installation falls under chapter 5.12 was not established. Transformers of 100 kVA to 1000 kVA, and mobile site transformers of 100 kVA or more, fall under Part 6, chapter 6.13 (art. 6.13.1.1, 1° and 2°), which has its own PCB rules in art. 6.13.2.2 (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3); whether a given transformer is classified was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","Not archived or read: the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs, which applies alongside (art. 5.12.0.2 § 1, opening words). \"Toezichthouder\" is rendered as the supervising officer; who that is for a given installation was not checked.","Grouping: the siting, room-separation, sign and ventilation requirements of § 2, 1° are kept together because they bind the same actor on the same trigger (housing a remaining PCB or PCT transformer) and together describe one room, with one alternative-measures clause for closed electrical rooms. The construction rules of § 1, 3° (EI 60 walls, EI1 30 doors) also apply (lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9). The test methods behind EI1 30 and EI60 and the regulatory pictograms were not read; what counts as equivalent safety guarantees is not defined in the article.","For Flie: relevant only to a company that operates a classified transformer at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker. The PCB content of a given transformer is a fact Flie cannot establish.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w6-r2c-fix): atomic successor of lk-2c7c762d-bb23-4f66-bad4-284f64ad022f, split because the blind final review run-lr5-opus-w6-r2b-fin-a raised for the parallel record lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 (art. 6.13.2.2) a MAJOR ATOMICITY finding (the five § 2, 1° to 5° obligations bundled with the ban), which the orchestrator applied to this record of the same structure. This successor holds § 2, second sentence, 1° (siting, room separation, signs and ventilation of the room) only. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c7c762d-bb23-4f66-bad4-284f64ad022f","evidenceIds":["e8","e9"],"note":"Atomic successor for § 2, second sentence, 1° (siting, room separation, signs and ventilation of the room)."},{"type":"DEPENDS_ON","target":"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712","evidenceIds":["e7","e8"],"note":"The § 2 conditions apply only to the PCB or PCT transformers that the § 2 exception to the ban keeps in use; the ban and its exception are stated in the target."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e9","e5","e10"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d

- inputSha256: `2d001471f6cf258b435e62d5a5aa681accf6100514b7c6f0a73fb4574a65b41f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12d5ea81176ccf5cd56f1719 (context), flemish-vlarem-ii-1995/p-baa7246814e9a438595fa3b9 (cited), flemish-vlarem-ii-1995/p-33c317f45e02e0d6680a9861 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (cited), flemish-vlarem-ii-1995/p-eaf762d50b8054626a1a598c (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-eed427ed5e2544b3dfa33cc1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cb7485f37cde7f4bcd2e88d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-218c7035ec8812b27da51f98 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.5 § 3, 2° (version from 1 June 2015), stores of flammable liquids (rubric 6.4, section 5.6.1): in places not open to the public, wearing shoes or clothing that can cause sparking is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baa7246814e9a438595fa3b9","versionStart":"2015-06-01","quote":"2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a2fc2b0a87252a938eb9ad4","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.5. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3\n2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*\n3° | Meer dan 5.000.000 l"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cb7485f37cde7f4bcd2e88d","quote":"104° “brandbare vloeistoffen”:\nvloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C."},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"Anyone in the places of a rubric 6.4 store that are not open to the public, including workers (the ban is impersonal).","evidenceIds":["e1","e2"]},"action":{"text":"Do not wear shoes or clothing that can give rise to sparking.","evidenceIds":["e1"]},"conditions":[{"text":"Places not open to the public; the text does not limit the ban to the zoned places of § 3, 1°.","evidenceIds":["e1"]},{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e2"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026). Liquid fuels labelled GHS02 are classified under rubric 17.3 instead and follow chapter 5.17.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport (road, rail, water or air, including loading, unloading and transfer in ports, on quays or at railway yards) is not subject to VLAREM II, except stores there intended for regularly storing such liquids for a short time.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e3"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016 (art. 5.6.1.1.5 is not among the provisions deferred to 1 June 2018). Both dates have passed.","evidenceIds":["e10"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1.","evidenceIds":["e5","e6"]}],"limitations":["Force: Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.1 and art. 5.6.1.1.5 in the versions from 1 June 2015 as current, with no later or announced version; the Official Gazette texts of amending decrees were not read. Annex 1 is quoted in the version from 3 November 2026 (Codex article versions 1553163 and 1553166); art. 1.1.2 in the version from 12 December 2026 (version 1533300), which reads the same as the earlier versions for these definitions. The art. 1.1.2 heading names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition for rubric 6.4 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4.","Which rubric a stored fuel falls under depends on its label and flash point, which Flie does not know; whether a particular depot, yard or site store is classified is not concluded here. The federal Codex on well-being at work has its own rules on flammable-liquid stores (see lk-35414f01, lk-6dde8eeb, lk-f80c5fb1); how both apply together was not examined.","Not stated: which shoes or clothing can cause sparking; no standard is named and none is inferred. The pictogram duty for this ban is stated in a separate successor (§ 4).","For Flie: no worker-screen rule by default; personal protective equipment rules under the federal well-being law are separate.","LR5 improvement 2026-12-15: split from the compound record lk-1c56c10c-1a84-4bcf-b455-712f2840d74d after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.5 §§ 2 to 4; this record states only the ban on spark-producing shoes or clothing (§ 3, 2°). The section scope and its transport exclusion (art. 5.6.1.1.1) and the art. 3.2.3.3 transition were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c56c10c-1a84-4bcf-b455-712f2840d74d","evidenceIds":["e1"],"note":"Clothing part of the compound record. e1, e2, e3, e5, e6, e7, e8, e9 repeat the original's e6, e9, e8, e10, e11, e12, e13, e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e1","e11","e12","e13","e14","e15","e10","e16","e17","e18","e19"],"note":"Art. 5.6.1.1.5 § 3, 2° applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 158) inserted chapter 5.6. That decree already gave rubric 6.4 the same capacity limits (art. 32) and defined flammable liquids with the same flash points (art. 3). Art. 1.1.2 and annex 1 are quoted in later versions (12 December and 3 November 2026); in rubric 6.4 the decree of 1 October 2026 only added the code M2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Not settled: arts. 5.6.1.2.11 § 2 and 5.6.1.3.17 § 2 (tanks from before the cut-off dates in the 1990s) and arts. 5.6.1.2.12 § 1 and 5.6.1.3.18 § 1 (tanks first classified in rubric 6.4 from 1 June 2015) switch off the distance and prohibition rules (\"afstands- en verbodsregels\") for those tanks. The text does not say whether that includes this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef

- inputSha256: `1cb98092104c5b993742cf83397317ea880d729cf9f2ba7752d9a9d6f8e314f7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3ba247681fefea1e3131dfc6 (context), flemish-vlarem-ii-1995/p-a549bf0ea64387f708ba7094 (cited), flemish-vlarem-ii-1995/p-679c6a4d79ba4806f1412156 (cited), flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (cited), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0c36348d48b94c72f16c5171 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-3235275467318216f19ce605 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-63e9ded48bb5ed58be664f11 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6b77611c9c1c61a287a7beb (context), flemish-environment-amendment-decree-2016-03-18/p-1b810d86f53e69ecf72c6e68 (context), flemish-environment-amendment-decree-2016-03-18/p-e8b10f70df0296d769602bb3 (cited), flemish-environment-amendment-decree-2016-03-18/p-f4d872eaa6d532a0dfec9302 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef","kind":"obligation","title":"VLAREM II art. 5.17.3.2.10 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): only the appointed staff (aangestelden) have access to the store, and a clearly visible notice forbids access to persons foreign to the installation and to those not called there by their work","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a549bf0ea64387f708ba7094","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-679c6a4d79ba4806f1412156","versionStart":"2015-06-01","quote":"§1. Alleen de aangestelden hebben toegang tot de opslagplaats."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a18d37738d655e332f8a2a0e","versionStart":"2015-06-01","quote":"§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a549bf0ea64387f708ba7094","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.10. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-3235275467318216f19ce605","quote":"§1. Alleen de aangestelden hebben toegang tot de opslagplaats."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-63e9ded48bb5ed58be664f11","quote":"§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn."},{"id":"e16","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-e8b10f70df0296d769602bb3","versionStart":"2016-09-05","quote":"In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer \"5.6.2.3.6\" vervangen door het artikelnummer \"5.6.1.3.6\", de zinsnede \"5.7.1.4, § 2\" vervangen door de zinsnede \"5.7.1.4, § 1\" en wordt de zinsnede \"5.17.4.1.16, §§ §§ 3, 4, 5, 6\" vervangen door de zinsnede \"5.17.4.1.16\"."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Limits access to the store to its appointed staff and posts a clearly visible notice forbidding access to outsiders and to persons not called there by their work.","evidenceIds":["e2","e3"]},"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e6","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.10 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2; art. 3.2.3.3 and 3.2.3.2 (CLP adaptation of existing storage) are the only transitional rules identified, and whether they reach this article for a given store stays unknown.","Related: where the store is in a building or place freely accessible to the public, art. 5.17.3.2.3 § 4 requires a non-combustible fence of at least two metres or lockable metal cages (stated in lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, not here). Who counts as 'aangestelde' is not defined in the article.","For Flie: a depot's gas-cylinder store could carry a short office-configured safety note (no smoking, no open flame, staff only), off by default on worker screens; it is advice, not a rule, and Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564, which joined arts. 5.17.3.2.9 to 5.17.3.2.11 with mixed actors and stated the zone 2 rule for all electrical appliances; this record states art. 5.17.3.2.10 only. The original keeps its text and history.","Research packages rq-ae972fa64189d2e143722ade5af75d27 and rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564","evidenceIds":["e1","e2","e3"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e11","e12","e6","e13","e14","e15","e16"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 5 September 2016 is that of the transitional art. 3.2.3.3, where the decree of 18 March 2016 corrected only article references. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8565c57f-9326-4f4d-88d4-426bc800196e

- inputSha256: `a3462b38940a456d2f9dab42c4706b5c4152597f9e1ea03ff415d1a9576c7c9e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8565c57f-9326-4f4d-88d4-426bc800196e","kind":"obligation","title":"VLAREM II art. 5.17.3.1.2 § 3, last subparagraph (rubric 17.1.2; rooms or places where GHS02 group 1 gases are produced, stored or handled): the presence of the gases, the smoking ban and the ban on making fire are indicated with clearly visible pictograms set by the royal decree of 17 June 1997","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-44f7b0b850bf80cba58b0d57","quote":"De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997."},{"id":"e9","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee, for the rooms or places where GHS02 group 1 gases are produced, stored or handled. VLAREM II conditions bind the operator; workers, drivers and contractors are concerned only as persons whose conduct the operator must control.","evidenceIds":["e1","e2"]},"action":{"text":"Indicate the presence of GHS02 group 1 gases, the smoking ban and the fire ban with clearly visible pictograms as set by the royal decree of 17 June 1997.","evidenceIds":["e3"]},"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","The royal decree of 17 June 1997 (safety and health signs at work) was not read; which pictograms it sets was not checked.","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the pictogram duty of the last subparagraph of § 3. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 3, last subparagraph (pictograms)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The decree of 3 May 2019 changed only one word in art. 5.17.3.1.2, § 3, 4°, which this record does not state, so the later version start of 1 October 2019 does not move the start of the rule. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7

- inputSha256: `33ebcae9783784c5ece72d709b93b62f5e4094033121900b4a2d6f4638e23c36`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (cited), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9eaa6417147cdff8f336ea07 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1fd32894eb36b151289094b8 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-fd14e126b5b4dc90e1e4c924 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cb61e6c6bf152134f3967db (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d79843a422a20cd31df8f708 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-2066abc0cb4ccb55f3260cb9 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-031d37c4d7eed075efe82da0 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b0062133dd32db440003ca3b (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-2b4b3c12820702c9add7a35b (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-027b04894b0dd4a6daf91966 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e0c19538501f2c090de0ecbb (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d64add1b5dc1e4c50ff618aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7","kind":"obligation","title":"VLAREM II annex 5.17.6 (pits for underground tanks): a pit (groeve) may be built of reinforced concrete, fibre concrete, sprayed concrete, brick masonry or concrete-block masonry, designed for earth and groundwater pressure, the tank load and roof loads under the applicable standards, made watertight and liquid-tight, and built according to the annex or an equivalent code of good practice accepted by an environmental expert in the discipline of containers for gases or hazardous substances or a competent expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)\n1. MATERIALEN\nDe volgende materialen mogen voor de bouw van een groeve worden aangewend:\n- gewapend beton;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"- vezelbeton;\n- spuitbeton;\n- metselwerk in baksteen;\n- metselwerk in betonblokken.\n2. STABILITEIT\nBij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:\n- de optredende gronddrukken en grondwaterdrukken;\n- de lastverdeling van de tank op de groeve;\n- de daklasten"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"3. WATERDICHTHEID VAN DE GROEVE"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1fd32894eb36b151289094b8","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d79843a422a20cd31df8f708","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e18","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b0062133dd32db440003ca3b","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2 wordt het tweede lid opgeheven."},{"id":"e19","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-e0c19538501f2c090de0ecbb","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2 wordt het tweede lid opgeheven."}],"actor":{"text":"Whoever builds a pit for an underground tank under art. 5.6.1.2.5, § 3 (flammable liquids) or art. 5.17.4.2.5, § 3 (hazardous products); the annex itself names no actor.","evidenceIds":["e1","e4","e9","e10"]},"action":{"text":"Build the pit according to annex 5.17.6 or an equivalent accepted code of good practice.","evidenceIds":["e4"]},"conditions":[{"text":"Permitted materials: reinforced concrete, fibre concrete, sprayed concrete, brick masonry, concrete-block masonry.","evidenceIds":["e1","e2"]},{"text":"The design accounts for earth and groundwater pressures, the tank load on the pit and roof loads; calculation and sizing follow the applicable standards.","evidenceIds":["e2","e8"]},{"text":"Watertightness can be ensured under the rules of the named technical specifications for private building works (section 3); for liquid-tightness the sealing system chosen must resist the products stored in the tank (section 4).","evidenceIds":["e3","e5","e6"]},{"text":"If the pit of a metal tank is filled with sand, earth or another material, a competent corrosion bureau must confirm that the fill is 'little corrosive', holds nothing that can damage the wall or its coating, or is inert (section 6).","evidenceIds":["e7"]}],"exceptions":[{"text":"An equivalent code of good practice accepted by a recognised environmental expert or a competent expert.","evidenceIds":["e4"]}],"limitations":["Arts. 5.6.1.2.5, § 3 and 5.17.4.2.5, § 3 (versions from 1 January 2025) make the annex binding; their other paragraphs on pits are in lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7 (art. 5.6.1.2.5) and lk-0b77502a-857e-4527-bca9-97f3298afdb3 (art. 5.17.4.2.5), successors of the split record lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2. Section 5 of the annex (a recommendation) and the rest of section 6 (fill for thermosetting-plastic tanks; filling is mandatory for group 1 hazardous liquids unless the permit says otherwise) are not claimed here. The mechanical article label of these passages ('Art. 5.60.4') is wrong: the text is annex 5.17.6.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: cross-reference to the split record lk-e18bbe8f replaced by its successors, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19"],"note":"Start of the quoted version of annex 5.17.6, as its own heading shows. Arts. 5.6.1.2.5 § 3 and 5.17.4.2.5 § 3, which make the annex binding, have read the same since 1 June 2015 (arts. 158 and 271 of the Flemish decree of 16 May 2014); the decree of 6 September 2024 behind their versions of 1 January 2025 changed only §§ 1 and 2. The annex text before 23 February 2017 is not archived, so an earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-3f644a2b520c8a7bb52c4c12 (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§4. Aerosolen, die bij lekken aanleiding kunnen geven tot gevaarlijke reacties, mogen niet samen opgeslagen worden. Alternatieven die vermijden dat de lekkende producten, die gevaarlijk met elkaar kunnen reageren, met elkaar in contact kunnen komen, zijn eveneens toegelaten.
```

### flemish-vlarem-ii-1995 p-a98b71a80a05bbbdf036b7f4 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§5. De opslagplaats is ontoegankelijk voor onbevoegden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e2042a097737732c06c73415 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 5.17.2.5. (vanaf 2015-06-01)
Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018.
```

### flemish-vlarem-ii-1995 p-a1642a97111fc44b1195a540 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 5.17.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cae31b858a531cfc312ddef3 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a977df353f32fb392cca35ec (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-382c93e630ff33f217c011c0 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 5.17.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-858ab27ae51e32ebd65304e8 (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§1. De opslag van aerosolen gebeurt beschermd van de zon en wordt niet blootgesteld aan temperaturen boven 50 °C.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-7ded26e6-1205-440e-9693-78943f3b85bb, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-7ded26e6-1205-440e-9693-78943f3b85bb, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-7ded26e6-1205-440e-9693-78943f3b85bb, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-09e0b96e0388221e54efb36e (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 5.17.2.6. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-ee8aba5c441d8fc671e6bfe0 (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 5.17.1.21. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-41d58a8b789f870c35028ca0 (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 259. (vanaf )
In artikel 5.17.1.16, §1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt de zin “Deze plaats of dit lokaal zijn voorzien van pictogrammen volgens het Algemeen Reglement voor de arbeidsbescherming die wijzen op het brandgevaar.” vervangen door de zin “Die plaats of dat lokaal is voorzien van reglementaire pictogrammen die wijzen op het brandgevaar.”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-950c195b0d9237e9a5be8319 (cited by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
ART. 260. (vanaf )
Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° het opschrift van afdeling 5.17.2 wordt vervangen door wat volgt:
“Afdeling 5.17.2. Opslagplaatsen voor aerosolen”;
2° artikel 5.17.2.1 tot en met 5.17.2.5 worden vervangen door wat volgt:
“Art. 5.17.2.1. §1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0bbc5a54af37fc82c64a4410 (context by lk-764dfc08-6a3c-4e4c-b07a-6c8ba5bd5012)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212, lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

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

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212, lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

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

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212, lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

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

### flemish-vlarem-ii-1995 p-ff39ed8846f1a9ed094d5f6e (cited by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830)

```text
2. Overvulbeveiligings- en overvulwaarschuwingssystemen
2.1. Het overvulwaarschuwingssysteem
Het doel van het overvulwaarschuwingssysteem is de toezichter (exploitant of zijn aangestelde) van de vuloperatie op de hoogte te brengen zodra de te vullen houder voor maximaal 95% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
Om in voldoende mate de aandacht van de toezichter (exploitant of zijn aangestelde) te hebben, wordt gekozen voor een akoestisch signaal. De meting van het alarmniveau van de vloeistof kan op verschillende manieren, zoals mechanisch met vlotter, hydrostatisch, elektrisch, akoestisch, optisch, elektromagnetisch, radiometrisch of met trilvorken gebeuren. Dat geldt ook voor de overbrenging van het meetsignaal naar het akoestische signaal. Het afstellen van het waarschuwingssysteem op een vullingsgraad van maximaal 95% geeft aan de toezichter (exploitant of zijn aangestelde) de nodige tijd om de vuloperatie stil te zetten vóór overvulling kan ontstaan.
Het systeem wordt zo ingesteld dat een waarschuwingssignaal hoorbaar (≥ 70 dB) is op de vulplaats als de inhoud van het compartiment of de houder het alarmniveau bereikt.
Het audiosignaal kan gecombineerd worden met een visueel signaal. Het visuele signaal mag pas doven als het volume in de houder daalt onder de vullingsgraad van maximaal 95% van het nominale waterinhoudsvermogen.
Bij langeafstandsvulling is het noodzakelijk rekening te houden met de inhoud van de houder, de vulleiding en de vulslang van de vrachtwagen. Daarvoor moet het peilmetingssysteem voorzien zijn van een systeem om de vuloperatie tijdig te kunnen stoppen.
Het gebruik van een alarmfluit als waarschuwingssysteem is niet afdoende. Bijkomende voorzieningen om het signaal over te brengen zijn dus vereist in de gevallen waar de vulopening relatief ver verwijderd is van de ontluchtingsleiding.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van systemen met batterijen. In een dergelijk geval zal het systeem tegen overvulling uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
2.2. Het beveiligingssysteem
Het doel van het beveiligingssysteem is de automatische onderbreking bij overvulling van de vuloperatie zonder tussenkomst van de toezichter (exploitant of zijn aangestelde). Het onderbreken van de vuloperatie moet ingaan als de houder voor maximaal 98% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
De meting van het alarmniveau van de vloeistof kan zoals vermeld onder punt 2.1. Het overbrengen van het alarmsignaal naar een afsluitkraan bij gravitaire vulling of naar een vulpomp kan ook mechanisch of elektrisch. Aangezien de afsluitkraan of de vulpomp alsook een signaalversterker in de praktijk opgesteld zijn op de bevoorradende tankwagen, moet de meetsonde of de grenswaardeschakelaar verenigbaar zijn met de installatie op de bevoorradende tankwagen.
Elke houder die voorzien is van een grenswaardeschakelaar moet afzonderlijk kunnen worden aangesloten op de signaalversterker.
Bij toestellen die de voeding rechtstreeks onderbreken in de vulpijp (mechanische kleppen) op de houder, moeten de nodige voorzieningen getroffen worden om een gevaarlijke overdruk door de vulpomp in de vulslang te voorkomen.
De bemerkingen voor langeafstandsvulling, zoals vermeld onder punt 2.1, over het lager instellen van het alarmsignaal gelden ook voor het automatische beveiligingssysteem.
2.3. De controle op de bouw van een systeem tegen overvulling
2.3.1. Controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling
2.3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd systeem tegen overvulling
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
```

### flemish-vlarem-ii-1995 p-fe106e8b12ece199312e89e5 (context by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830)

```text
2° de gebruikte constructiecode of de code van goede praktijk;
3° het beschrijvende document van alle onderdelen;
4° de constructieschets van het systeem;
5° de informatie over de chemische resistentie van de onderdelen, de temperaturen waarbij het systeem ingezet wordt, de drukken die het systeem kan weerstaan, de verwachte levensduur;
6° inzetbaarheid van het systeem als waarschuwings- of beveiligingssysteem;
7° het veiligheidsinformatieblad van de leverancier van het op te slagen product;
8° de resultaten van een risicoanalyse waaruit buiten de geschiktheid ook de veiligheid en de potentiële functionele afwijkingen moeten blijken;
9° een standaard gebruikshandleiding, waarin op overzichtelijke wijze de inbouw-, de gebruiks- en de onderhoudsvoorschriften zijn opgenomen;
10° de omschrijving van de methode (testprocedure) waarop door de deskundige de goede werking van het systeem initieel en periodiek onderzocht moet kunnen worden, zoals vereist in deze wetgeving;
11° eventuele technische rapporten, opgesteld door Europese instellingen die daarin gespecialiseerd zijn, kunnen het ingediende dossier mee ondersteunen.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.3.1.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van de constructie over tot een controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles:
1° de controle ter plaatse van de conformiteit van het systeem tegen overvulling met het ingediende dossier ;
2° de controle van de goede werking van het systeem tegen overvulling ;
3° de controle op de hoogte-instelling doorvoeren.
De deskundige stelt een gedetailleerd verslag op dat voldoende informatie bevat over de controles, de resultaten van de controles, de locatie en de datum van de uitgevoerde controles en de inzetbaarheid van het systeem tegen overvulling. De goedkeuring van een afzonderlijk gebouwd systeem tegen overvulling is begrensd voor de toepassing waarvoor ze is aangevraagd.
Het verslag wordt ondertekend door de deskundige.
Aan het systeem tegen overvulling wordt een kenplaat voorzien met een verwijzing naar het goedkeuringsnummer van het verslag van de controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling.
```

### flemish-vlarem-ii-1995 p-76d913b130a59cad16b0a94c (context by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830)

```text
ordernummer:
2. Opdrachtgever
ordernummer:
andere informatie:
3. Gegevens van het systeem tegen overvulling
model / type:
fabricagenummer toestel:
fabricagedatum (maand/jaar):
gebruikte constructiecode:
constructielocatie:
geldigheidsgebied:
chemische resistentie onderdelen:
gebruikstemperaturen (min/max in °C):
toegestane drukken (in bar of kPa):
verwachte levensduur (in jaar):
inzetbaarheid (waarschuwings- of beveiligingssysteem):
materialen uitvoering (delen in contact met vloeistof/dampen):
prestatieverklaring CE aanwezig (Declaration of Performance):
4. Dit systeem tegen overvulling is geproduceerd conform het prototypekeuringsverslag met nummer: ……………., afgeleverd door de bevoegde deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan)
originele aanvangsdatum prototypekeuring:
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (cited by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212)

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

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212)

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

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830, lk-7917db3b-d90e-443e-8227-2a0755406212)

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

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-7917db3b-d90e-443e-8227-2a0755406212)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (context by lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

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

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (cited by lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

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

### flemish-vlarem-ii-1995 p-e8581e719ec0d3b64d2748f7 (context by lk-7a097bd0-d663-42c4-8511-5d5734b0454d)

```text
2. Controle op de bouw van een permanent lekdetectiesysteem
2.1. De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem
2.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd lekdetectiesysteem
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gebruikte constructiecode of de code van goede praktijk;
3° het beschrijvende document van alle onderdelen;
4° de constructieschets van het systeem;
5° de informatie over de chemische resistentie van de onderdelen, de temperaturen waarbij het systeem ingezet wordt, de drukken die het systeem kan weerstaan, de verwachte of berekende economische levensduur;
6° de inzetbaarheid van het systeem;
7° de resultaten van een risicoanalyse waaruit buiten de geschiktheid ook de veiligheid en de potentiële functionele afwijkingen moeten blijken;
8° een standaardgebruikshandleiding, waarin op overzichtelijke wijze de inbouw-, de gebruiks-en de onderhoudsvoorschriften zijn weergegeven;
9° de omschrijving van de methode (testprocedure) waarop door de deskundige de goede werking van het systeem initieel en periodiek onderzocht moet kunnen worden, zoals vereist in deze wetgeving;
10° eventuele technische rapporten, opgesteld door daartoe bestaande Europese instellingen, kunnen het ingediende dossier mee ondersteunen.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. De evaluatie kan supplementaire eisen bevatten.
2.1.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van de constructie over tot een controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles:
1° de controle ter plaatse van de conformiteit van het lekdetectiesysteem met het ingediende dossier;
2° de controle van de goede werking van het lekdetectiesysteem.
```

### flemish-vlarem-ii-1995 p-dc719c6bfb40c75903eb283e (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
ART. 5.12.0.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst.
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-9736552cc34ff0af1e12946b (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
ART. 5.12.0.2. (vanaf 2022-12-12)
Transformatoren en shuntreactoren
```

### flemish-vlarem-ii-1995 p-3321800c21df08a9860a0152 (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:
1° transformatoren die polychloorbifenylen (PCB's) of polychloorterfenylen (PCT's) bevatten, zoals askareltransfor-matoren, zijn verboden;
2° de transformatoren en shuntreactoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen; daartoe wordt onder de transformatoren en shuntreactoren een vloeistofdichte inkuiping voorzien die bij lek de diëlektrische vloeistof opvangt. Wanneer het gaat om een bestaande transformator dient voormelde inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-45df23815e2ad8b4fc5a0050 (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt. Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;
3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren door een firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:
1° het bijvullen van transformatoren met pcb's is verboden;
2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-329b06dbff83aec5966ce0bf (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
12. | Elektriciteit
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
| b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
3° | meer dan 10.000 kVA | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
| b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
| 3° | meer dan 10.000 kW | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
1° | ...
2° | meer dan 1000 kVA | 2 | T
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-8e012a4dc4b62d959ec8faaf (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-84261dc1-fba2-4eb2-9771-cb275b282465)

```text
ART. 5.12.0.3. (vanaf 2022-12-12)
...
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-8b486a81b4353f45c7112551 (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465; excerpt; retrieve the complete passage with source.passages)

```text
17.3.6 | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07, met een gezamenlijke opslagcapaciteit van: 1° a) 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.k | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
15.5.2.l | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
15.5.2.m | opslagplaatsen voor voor het aquatisch milieu gevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09 met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
15.5.2.n | opslagplaatsen voor op lange termijn gezondheidsgevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08, met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.o | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen, zoals vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
15.5.2.p | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg als de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
15.5.2.r | installaties voor het mechanisch behandelen van metalen met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 29.5.2 | andere smederijen dan de smederijen, vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van: 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.s | installaties voor het ontvetten van metalen of voorwerpen uit metaal [...] met een totaal inhoudsvermogen van de baden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebuikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden] van 10 liter tot en met 300 liter als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 10 liter tot en met 1000 liter als ze volledig gelegen zijn in industriegebied | 29.5.5 | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de
[... 6590 more characters]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-5ed3eab1f78a6f9d3d9c4be5 (cited by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465; excerpt; retrieve the complete passage with source.passages)

```text
[... 10558 characters before]
ektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - de inrichtingen voor elektriciteitsproductie, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.1. opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen. 1.1° inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van: a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt 2.1° inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van: a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
19.8. 2°. d) | elektrische transformatoren met een individueel nominaal vermogen van 100 kVA tot en met 1.000 kVA | 12.2 | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2. De transformatoren, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.2 1° 100 kVA tot en met 1.000 kVA
19.8. 2°. e) | vaste inrichtingen voor het laden van elektrische accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 2° vaste inrichtingen voor het laden van accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW
19.8. 2°. f) | vast opgestelde elektrische batterijen waarvan het product van het vermogen, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000 | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 1° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000
19.8. 2°. g) | al dan niet overdekte ruimten waarin 3 tot en met 25 autovoertuigen of aanhangwagens worden gestald die geen personenwagens zijn | 15.1 | Al dan niet overdekte andere ruimte dan de ruimte, vermeld in rubriek 15.5 en 19.8, waarin de volgende voertuigen gestald worden 1° 3 tot en met 25 autovoertuigen of aanhangwagens, die geen personenwagens zijn
19.8. 2°. h) | luchtcompressoren en a
[... 3664 characters after]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-14f6635e243a1d8f5d7f38ad (context by lk-7aa9e8b9-1865-464c-87ee-848dfd6ca4e2, lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9, lk-84261dc1-fba2-4eb2-9771-cb275b282465; excerpt; retrieve the complete passage with source.passages)

```text
19.8. 2°. k) | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
19.8. 2°. l) | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
19.8. 2°. m) | opslagplaatsen voor vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09, met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
19.8. 2°. n) | opslagplaatsen voor vloeistoffen en vaste stoffen die op lange termijn een gevaar inhouden voor de gezondheid, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. o) | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen als vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
19.8. 2°. p) | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg voor zover de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
19.8. 2°. r) | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de extrusie en het opschuimen van kunststofprofielen, met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in een ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 23.2 | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de inrichtingen, vermeld in rubriek 41, met een geïnstalleerde totale drijfkracht van: opmerkingen: De inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen die vallen onder de toepassing van rubriek 19.8, zijn niet ingedeeld in deze rubriek. [...] 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. s) | opslag van kunststoffen en van voorwerpen uit kunststoffen, met een maximumcapaciteit van: 1) meer dan 10 ton tot en met 200 ton in een lokaal of meer dan 100 ton tot en met 800 ton in openlucht, als de inrichting volledig is gelegen in een industriegebied 2) meer dan 10 ton tot en met 20 ton in een lokaal of meer dan 100 ton tot en met 200 ton in openlucht, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 23.3 | opslag van kunststoffen en van voorwerpen uit kunststoffen, met uitzondering van de opslag, vermeld in rubriek 41 en 48, met een capaciteit van: opmerking: opslag van kunststoffen en
[... 4852 more characters]
```

### flemish-vlarem-ii-1995 p-2ff500f71fd29374388142db (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 5.17.4.1.21. (vanaf 2025-01-01)
Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-34c43b57ae46c4c0caa471a7 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.2.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-e8d0cdb7ae3a028883335b40 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-86de77c570fa47688dc2326d (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° de brandbestrijdingsmiddelen;
5° in voorkomend geval, het lekdetectiesysteem;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-58ad85b3ac3610b519ef8cfa (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-730eea7dc5bed550167596f4 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-23cc1964ce7ca265c4f43d87 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-be96e555d611d86abacb6723 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.3.16. (vanaf 2025-01-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ba62371d28f362b42bdc4d58 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
Art. 5.17.4.2.2. §1. Op een duidelijk zichtbare en goed bereikbare plaats bij de houder, wordt een kenplaat aangebracht conform bijlage 5.17.2.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d01a909bb3d0d15b0cda6cb9 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1cb3c5d0cd053e7b65ec7c94 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
Art. 5.17.4.2.3. §1. De ontluchtingsleiding mondt uit in de open lucht op ten minste 3 meter hoogte boven het maaiveld en op minstens 3 m van elke opening in een lokaal en de grenzen van de percelen van derden.
De plaatsing van de monding van ontluchtingspijpen onder constructiegedeelten, zoals bijvoorbeeld dakoversteken, is verboden.
Alle nodige maatregelen worden getroffen om waterinfiltratie te vermijden via de ontluchtingsleiding.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-85f6517688a5a531b5306ddc (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
Art. 5.17.4.3.5. §1. Op de vaste houder wordt op een zichtbare en goed bereikbare plaats een kenplaat aangebracht, conform bijlage 5.17.2.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-09fd58a5802b03bb7786899f (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-e6ea065d3c39bed7fb75eb40 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
Art. 5.17.4.3.6. §1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8cee1edb789f876b9c1a1b87 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 31. (vanaf 2025-01-01)
Aan deel 5, hoofdstuk 5.17, afdeling 5.17.4, subafdeling 5.17.4.1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt een artikel 5.17.4.1.21 toegevoegd, dat luidt als volgt:
“Art. 5.17.4.1.21. Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8fcb5461c60195d54e4513d3 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 32. (vanaf 2025-01-01)
In artikel 5.17.4.2.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:
“§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-027b04894b0dd4a6daf91966 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 33. (vanaf 2025-01-01)
In artikel 5.17.4.2.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-544ffc15394df425c773ef1d (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 45. (vanaf 2025-01-01)
In artikel 5.17.4.3.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
“Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° de brandbestrijdingsmiddelen;
5° in voorkomend geval, het lekdetectiesysteem;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.”;
2° tussen het tweede lid en derde lid wordt een lid ingevoegd, dat luidt als volgt:
“De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-5eff89dbc8ef7b062ace512d (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 46. (vanaf 2025-01-01)
In artikel 5.17.4.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:
“§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-f16f9355b0aa94e23ea98289 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 47. (vanaf 2025-01-01)
In artikel 5.17.4.3.16 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, tweede lid, 1°, worden tussen het woord “conformiteit” en de zinsnede “, in het attest” de woorden “of het verslag van de controle op de bouw” ingevoegd;
2° in paragraaf 1, tweede lid, wordt punt 2° vervangen door wat volgt:
“2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;”;
3° in paragraaf 1, tweede lid, 4°, k), worden de woorden “van de goede staat” vervangen door de woorden “naar de doeltreffendheid en de goede werking”;
4° in paragraaf 2 wordt tussen het eerste en het tweede lid een lid ingevoegd, dat luidt als volgt:
“In afwijking van het eerste lid geldt voor houders die gebouwd zijn vanaf 1 januari 2025, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is.”;
5° in paragraaf 2, tweede lid, die paragraaf 2, derde lid, wordt, worden de woorden “Dit onderzoek omvat” vervangen door de woorden “Het algemene onderzoek omvat”;
6° in paragraaf 4 worden de woorden “kwaliteit en de levensduur” vervangen door de woorden “kwaliteitstoestand en de resterende minimale levensduur”.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (cited by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-c26f9bfb08b51290131f44b3 (cited by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
§1. Met behoud van de toepassing van verdere bepalingen worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij: <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-a209d0c092ca5b2359008444 (context by lk-7ded26e6-1205-440e-9693-78943f3b85bb)

```text
§2. Als in de inrichting diverse producten, die gekenmerkt worden door verschillende gevarenpictogrammen, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.17.1.
Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-9c68a88d9cea30c73006e2d3 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-750236ff5f2b8dee08f70630 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cbfc430e2c902a8a0c32d1e8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02. Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C.
```

### flemish-vlarem-ii-1995 p-a50cd0925ee0d97214a0d924 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen.
```

### flemish-vlarem-ii-1995 p-4e3534c3e386bb1d38bda779 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. In de lokalen waar gevaarlijke producten worden opgeslagen :<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;
2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-1524a422b23409276a8da767 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-4ac059135bd19e5b76dfd2f8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-17ad8f1c1312123afe34ba72 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.12.0.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-92a7c87585a78ce829ca8453 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-b75514443a3149d861ad426f (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-9ceee4b8fe924e42f3987f26 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 4. De nodige maatregelen dienen getroffen om stofexplosies te vermijden. Inzonderheid dienen daartoe, naast de maatregelen voorgeschreven in § 3, de nodige voorzorgen genomen om de vorming van elektro-statische ladingen te voorkomen. Met dit doel dienen alle metalen delen van de installaties, van de stofopzuiginstallatie en van de opslag-tanks alsmede van de laad- en losinrichtingen met de aarde verbonden.
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a9a175ff1f42b562d0801121 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 5.17.3.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-54ab530d62c66670cbc78c31 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-vlarem-ii-1995 p-ff407198d1e846efc2de940c (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-be47f80269f773bfc4a1e855 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met motorvoertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-vlarem-ii-1995 p-de5480707bfc272bbee08610 (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-0ecb781c19230a199877200b (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 5.17.1.4. (vanaf 2019-10-01)
De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bd8e0cfdf9099161560e276b (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-44f7b0b850bf80cba58b0d57 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met voertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d16c2c194f8eba03e61ba76e (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0, lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-41115bdcce1ec5d14a90605f (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0)

```text
Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-52c1f0d87a850dffd41d6220 (cited by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0)

```text
ART 135. (vanaf 2019-10-01)
In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-4c4816cc0537a910d400a534 (context by lk-82c31c7a-ad79-4481-bfc1-944cba797ec0)

```text
ART 136. (vanaf 2019-10-01)
In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-vlarem-ii-1995 p-85fb285e0fb4d786b5312277 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§2. De scheidingsafstanden, vermeld in pargaraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde stockeringszone en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de in minimale scheidingsafstanden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-33beaf826a54583fdf10ff9f (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
ART. 5.17.3.2.5. (vanaf 2015-06-01)
Bouw van de open opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-6f2ecc89c0ac40b86ad29b4e (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§1. De vloer van de open opslagplaats bestaat uit een weerstandbiedend en voor bodemverontreinigende gassen ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is.
```

### flemish-vlarem-ii-1995 p-08b62cfac12bd7ac69a5bac0 (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§2. De vloer van de opslagplaats, waar gassen van groep 1, groep 2, groep 3 -met uitzondering van niet-diepgekoelde gassen, die naast gevarenpictogram GHS04, enkel en alleen gekenmerkt worden door gevarenpictogram GHS03 – of diepgekoelde gassen van groep 4 worden opgeslagen met een soortelijk gewicht groter dan dat van lucht, mag over zijn hele oppervlakte niet lager liggen dan het belendende terrein en mag noch openingen noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien. Deze voorschriften gelden eveneens binnen de zone afgebakend door scheidingsafstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-vlarem-ii-1995 p-795791dc6947cbee9fcb35ee (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§3. Als de open opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-vlarem-ii-1995 p-061c1eacd77b1e4a7d9def53 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
ART. 5.17.3.2.6.. (vanaf 2015-06-01)
Bouw van de gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-82e9ab7d-a130-4398-9e26-b8a50cc82d87, lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-e97fbcab68be4500a9040df6 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 5.65.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 65 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-27ddae99831f2ceaf0d166c7 (cited by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART. 6.2.2.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9fa488ce669974468b0ae124 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
§1. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden wanneer de openbare weg van openbare riolering is voorzien met uitzondering van lozingen gelegen in het individueel te optimaliseren buitengebied. Voor woningen gelegen in het centrale gebied, collectief geoptimaliseerd buitengebied of collectief te optimaliseren buitengebied kan hiervan worden afgeweken als de afstand tussen de woongelegenheid of het lozingspunt en de openbare riolering meer dan 250 meter bedraagt, of als de aansluiting moet uitgevoerd worden via een of meerdere percelen van derden. Bij afwijking worden de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 6.2.2.4, nageleefd.
```

### flemish-vlarem-ii-1995 p-9fd6eb51f9a03d2f66c0ed78 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-fe5f12546ef3572901e53383 (cited by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
§3. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd. Onder bestaande gebouwen worden hier de gebouwen bedoeld die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet gevat worden door deze verordening.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (cited by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-ce8f2b2051cc7022bf69bc11 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 181. (vanaf 2019-10-01)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt deel 5bis, dat bestaat uit artikel 5bis.0.1 tot en met 5bis. 19.8.4.15.3, opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-7a7c87876183d2c8dbb13b10 (cited by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 182. (vanaf 2019-10-01)
In artikel 6.2.2.1.2, § 3, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden "in een gesloten bebouwing" opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-9ef4d3a1a128d945bf279421 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 183. (vanaf 2019-10-01)
Aan hoofdstuk 6.3 van hetzelfde besluit wordt een artikel 6.3.0.5 toegevoegd, dat luidt als volgt:
"Art. 6.3.0.5. Artikel 6.3.0.2, 6.3.0.3 en 6.3.0.4 zijn niet van toepassing bij muziekactiviteiten in openlucht als een toelating is verkregen van het college van burgemeester en schepenen voor die muziekactiviteit als vermeld in artikel 6.7.3, § 3. Die uitzondering geldt alleen voor lichtbronnen die worden gebruikt voor het optreden en, als dat nodig is, voor de testperiodes die nodig zijn om de lichtbronnen voorafgaand aan de muziekactiviteit af te stellen.
De lichtbronnen worden zo afgesteld dat ze maximaal de doelzone voor het podium verlichten en naburige percelen en panden niet aanstralen. Het is verboden het luchtruim met sky-tracers, zoeklichten of vergelijkbare armaturen te verlichten.".
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-485165e911da62258f8a7326 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 46. (vanaf 2025-09-26)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “Lozing van niet-verontreinigd hemelwater en of bemalingswater” vervangen door de zinsnede “Niet-ingedeelde lozingen van hemelwater, van bemalingswater”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (cited by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (context by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-1995 p-12d5ea81176ccf5cd56f1719 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-baa7246814e9a438595fa3b9 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-vlarem-ii-1995 p-33c317f45e02e0d6680a9861 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-eaf762d50b8054626a1a598c (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. De verwarming van de lokalen waar brandbare vloeistoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brandrisico te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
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
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cf6c5c187c96d9be2606f9c (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
j) in rubriek 2.2.2, f), 2°, wordt in de kolom “Vlarebo” de letter “B” vervangen door de letter “A”;
k) in rubriek 2.2.2.g), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
l) in rubriek 2.2.2, g), 2°, wordt in de vijfde kolom “Coördinator” de letter “A” ingevoegd”;
m) in rubriek 2.2.3, tweede lid, wordt het woord “toepassing” vervangen door het woord “aanwending”;
n) in rubriek 2.2.3, a), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
o) in rubriek 2.2.3, b), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
p) in rubriek 2.2.3, b), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
q) in rubriek 2.2.3, c), 1°, worden in de kolom “bemerkingen” de letters “O” en “T” opgeheven;
r) in rubriek 2.2.3, c), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
s) in rubriek 2.2.3, c), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
t) in rubriek 2.2.3, e), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
u) in rubriek 2.2.3, f), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
v) rubriek 2.2.4 wordt vervangen door wat volgt:
“
2.2.4. | Dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011. Voor dierlijke bijproducten, andere dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van de rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van de rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van de rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3. 1° op- en overslag van dierlijke bijproducten 2° Opslag en activiteiten van a) categorie 3-materiaal b) categorie 2-materiaal c) categorie 1-materiaal | 2 2 1 1 | G,O,T,A G,O,T,A G,M,O,T G,M,O,T | N N B A | P P | J J | A A A A
”;
w) in rubriek 2.2.5, e), 1°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
x) in rubriek 2.2.5, f), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
y) in rubriek 2.3 wordt de zin “Het verbranden en meeverbranden van afvalstoffen al of niet met terugwinning van energie en/of stoffen, alsook het reinigen van recipiënten door uitbranden, zijn gerangschikt onder deze rubriek 2.3.” vervangen door de zin “Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3., ook als die handeling als een nuttige toepassing (terugwinning van energie en/of stoffen) wordt beschouwd.”;
z) in rubriek 2.3.3, a), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-eed427ed5e2544b3dfa33cc1 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
het verdrag betreffende de grensoverschrijdende gevolgen van industriële ongevallen, ondertekend in Helsinki op 17 maart 1992;
93° “afdeling, bevoegd voor milieueffectrapportering”:
de afdeling Milieu-, Natuur- en Energiebeleid van het Departement, zoals thans bepaald met toepassing van artikel 10 van het besluit van de Vlaamse Regering van 10 oktober 2003 tot regeling van de delegatie van beslissingsbevoegdheden aan de hoofden van de departementen van de Vlaamse ministeries;
94° “ARBIS”:
koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen.”;
95° “ingrijpende renovatie”:
renovatie waarvan de kosten hoger liggen dan 50 % van de investeringskosten voor een nieuwe vergelijkbare eenheid;
96° “kwalitatieve warmte-krachtkoppeling”:
warmte-krachtkoppeling die voldoet aan de voorwaarden voor kwalitatieve warmte-krachtkoppeling, gesteld in bijlage I bij het Energiebesluit van 19 november 2010;
97° “kosten-batenanalyse”:
een financieel-economische vergelijking tussen een installatie zonder benutting van restwarmte of aanwending van kwalitatieve warmtekrachtkoppeling en een gelijkwaardige installatie waarin restwarmte nuttig wordt gebruikt of die uitgebaat wordt als kwalitatieve warmtekrachtkoppeling, zoals beschreven in punt F19 van bijlage 4.B;
98° “aardgasopslag”:
de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
99° “aardgasaflevereenheden (homecompressors)”:
traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meerdere afleverslang(en);
100° “aardgasafleverinstallaties”:
inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, andere dan aardgasaflevereenheden, bestaande uit een of meerdere compressor(en), een eventuele aardgasopslag, en één of meerdere aflevertoestellen;”;
3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:
101° ”CLP-verordening“:
verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 en haar wijzigingen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cb7485f37cde7f4bcd2e88d (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
102° “gevaarlijke producten”:
stoffen en mengsels als vermeld in artikel 3 van de CLP-verordening
103° “gevaarlijke gassen”:
samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
104° “brandbare vloeistoffen”:
vloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C.
105° “gevarenklasse”:
de aard van het fysische, gezondheids- of milieugevaar volgens de CLP-verordening;
106° “gevarencategorie”:
onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria volgens de CLP-verordening;
107° “gevarenpictogram”:
grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken volgens de CLP-verordening;
108° "opslagplaats":
de ruimten of plaatsen in gebouwen, ondergronds of in open lucht, waarin de in dit reglement bedoelde gevaarlijke producten in vaste houders of in verplaatsbare recipiënten zijn opgeslagen in een hoeveelheid die het dagverbruik (24 uur) overschrijdt; hierbij wordt verstaan onder:
a) “vaste houders”: houders welke worden gevuld of bijgevuld op de plaats van gebruik;
b) “verplaatsbare recipiënten”: houders welke worden gevuld of bijgevuld op een plaats andere dan de plaats van gebruik;
worden niet als opslagplaats beschouwd:
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-218c7035ec8812b27da51f98 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
d) geïntegreerde brandstoftanks bij vast opgestelde motoren zoals bij aggregaten, pompen, noodgeneratoren, en dergelijke, met een maximale waterinhoud van 1000 l.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
| 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
| 2. | […]
| 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 bij dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent. Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
| | 1° | tot en met 5 m3/h:
| | a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| | b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
| | 2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
| | 3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
| 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
| | 1° | […]
| | 2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
| | 3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
| | 4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
| 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
| 6. 7. | […] een zelfstandige, geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer van de activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
”;
44° in rubriek 4.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
45° in rubriek 4.3, a), 3°, b), 3°, en c), 3°, wordt in kolom 6 de letter “P” opgeheven;
46° in rubriek 4.6, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
47° rubriek 5.1 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
“
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
”;
48° rubriek 5.4 wordt opgeheven;
49° in rubriek 5.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
50° in rubriek 6.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
51° in rubriek 6.2, 1°, b) en 2°, b), wordt aan kolom 6 de code “M2” toegevoegd;
52° rubriek 6.3 wordt opgeheven;
53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
54° in de titel van rubriek 7 wordt de zinsnede “en 20.4” opgeheven;
55° rubriek 7.1 wordt vervangen door wat volgt:
“
7.1. | inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van: distillatie extractie solvatie menging met een jaarcapaciteit:
| 1° | tot en met 1000 ton | 3 | | | | B
| 2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
| 3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
”;
56° rubriek 7.2 tot en met 7.10 worden opgeheven;
57° in rubriek 7.11 wordt in kolom 6 de letter “P” telkens vervangen door de code “M1”;
58° rubriek 7.12 wordt opgeheven;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
59° in rubriek 7.13, 1° tot en met 4°, wordt aan kolom 6 de code “M1” toegevoegd;
60° in rubriek 7.14 wordt aan kolom 6 de code “M1” toegevoegd;
61° in rubriek 9.1, 1. wordt aan kolom 6 de code “M2” toegevoegd;
62° in rubriek 9.3, 1, d), wordt in kolom 5 de letter “N” opgeheven;
63° in rubriek 9.4, 1, d), 1° en 2°, wordt in kolom 5 de letter “N” opgeheven;
64° in rubriek 9.5, d) 1° tot en met 3°, wordt in kolom 5 de letter “N” opgeheven;
65° in rubriek 10.1, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
66° in rubriek 10.2, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
67° rubriek 10.3 wordt opgeheven;
68° in rubriek 11.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
72° er wordt een rubriek 12.6 toegevoegd, die luidt als volgt:
“
12.6. | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
| 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
| 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
| 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
”;
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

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

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-84e7fdf5-106a-4748-bd99-bf0ac6cd268d)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-3ba247681fefea1e3131dfc6 (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-a549bf0ea64387f708ba7094 (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 5.17.3.2.10. (vanaf 2015-06-01)
Toegang tot de opslagplaats
```

### flemish-vlarem-ii-1995 p-679c6a4d79ba4806f1412156 (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§1. Alleen de aangestelden hebben toegang tot de opslagplaats.
```

### flemish-vlarem-ii-1995 p-a18d37738d655e332f8a2a0e (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0c36348d48b94c72f16c5171 (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
Art. 5.17.3.2.10. Toegang tot de opslagplaats
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-3235275467318216f19ce605 (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§1. Alleen de aangestelden hebben toegang tot de opslagplaats.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-63e9ded48bb5ed58be664f11 (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6b77611c9c1c61a287a7beb (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
Art. 5.17.3.2.11. Verplaatsbare recipiënten
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
Subafdeling 5.17.3.3. Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs
```

### flemish-environment-amendment-decree-2016-03-18 p-1b810d86f53e69ecf72c6e68 (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
Art. 2.8.2.4. Na iedere Vlaamse BBT-studie evalueert de afdeling, bevoegd voor milieuvergunningen, in overleg met de betrokken adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie, de noodzaak om aan de Vlaamse minister een ontwerp van besluit van de Vlaamse Regering tot het bepalen van de algemene of sectorale milieuvoorwaarden te bezorgen. In voorkomend geval, legt de Vlaamse minister het ontwerp van besluit tot het bepalen van de algemene of sectorale milieuvoorwaarden voor aan de Vlaamse Regering.
Na iedere Vlaamse BBT-studie stelt de Vlaamse minister richtlijnen op voor de betrokken overheden voor de aanbevelingen die via bijzondere milieuvoorwaarden kunnen worden opgelegd.".
```

### flemish-environment-amendment-decree-2016-03-18 p-e8b10f70df0296d769602bb3 (cited by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART 8. (vanaf 2016-09-05)
In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer "5.6.2.3.6" vervangen door het artikelnummer "5.6.1.3.6", de zinsnede "5.7.1.4, § 2" vervangen door de zinsnede "5.7.1.4, § 1" en wordt de zinsnede "5.17.4.1.16, §§ §§ 3, 4, 5, 6" vervangen door de zinsnede "5.17.4.1.16".
```

### flemish-environment-amendment-decree-2016-03-18 p-f4d872eaa6d532a0dfec9302 (context by lk-8561f2fd-0adc-4b62-974c-12d25cc4f6ef)

```text
ART 9. (vanaf 2016-09-05)
In artikel 4.1.7.1 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden "gevaarlijke stoffen" vervangen door de woorden "gevaarlijke producten".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-451108f9d815184b196ddd2c (context by lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
Art. 134. Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikel en die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-19cbd197da6c0bf9f6e54565 (cited by lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-623f6f25ccaa102a3c81c374 (context by lk-8565c57f-9326-4f4d-88d4-426bc800196e)

```text
Art. 136. In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal koper | 4,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal lood | 1,0 | 0,50
totaal nikkel | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal tin | | 0,50
totaal zilver | | 0,10
totaal zink | 7,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
cadmium :
galvanotechniek :
totaal cadmium | 0,60 | v.g.t.g.
totaal cadmium maandgemiddelde | 0,12
som metalen :
Cu+Ni+Zn+Cr+Pb | 15,0
(*) Op de datum van inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
c) Met behoud van de toepassing van de voorwaarden vermeld in dit artikel, gelden voor de inrichtingen, vermeld in rubriek 29.5.5 en 29.5.7, de volgende voorwaarden, tot en met 31 december 2018. Vanaf 1 januari 2019 gelden alleen de voorwaarden, vermeld in punt a) en b) :
o Afvalwaterstromen worden gescheiden overeenkomstig de noodzakelijke behandeling zodat een slibsamenstelling wordt verkregen waaruit de metalen gerecupereerd kunnen worden. De behandeling wordt uitgevoerd in batchreactoren.
o Cadmium- en kwikhoudende afvalwaterstromen worden afzonderlijk behandeld en bemonsterd. De maximumconcentraties in die afvalwaterstromen zijn :
totaal cadmium | 0,2 | mg/l
totaal kwik | 0,05 | mg/l
o Voor lozing in de openbare riolering of in oppervlaktewater wordt het afvalwater behandeld zodat de concentraties van de volgende substanties de volgende gehalten niet overschrijden :
```

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 0,5 | mg/l
totaal chroom (VI) | 0,1 | mg Cr/l
totaal koper | 0,5 | mg/l
totaal lood | 0,5 | mg/l
totaal nikkel | 0,5 | mg/l
totaal zink | 0,5 | mg/l
vrij cyanide | 0,2 | mg/l
som van vluchtige organische halogeenverbindingen, matig vluchtige organische halogeenverbindingen | 0,1 | mg Cl/l
Die gehalten worden bereikt zonder enige vorm van verdunning.
Inrichtingen met een kleine metaalvracht (dat is een vracht waarbij het effluent van de afvalwaterbehandelingsinstallatie een som van totaal chroom, totaal koper, totaal lood, totaal nikkel en totaal zink bevat die kleiner is dan 200 gram per dag), mogen na motivatie door de vergunningverlenende overheid maximaal de volgende gehalten aan totaal chroom, totaal koper, totaal nikkel en totaal zink lozen :
totaal chroom | 2,0 | mg/l
totaal koper | 2,0 | mg/l
totaal nikkel | 2,0 | mg/l
totaal zink | 2,0 | mg/l
o Afvalwater van processen waar vluchtige gehalogeneerde verbindingen worden gebruikt, zoals bij vetten en ontvetten, wordt afzonderlijk behandeld en mag de volgende gehalten niet overschrijden :
som van trichlooretheen, tetrachlooretheen en dichloormethaan | 0,1 | mg Cl/l
BIJLAGE 5.17.6. (vanaf 2017-02-23)
1. MATERIALEN
De volgende materialen mogen voor de bouw van een groeve worden aangewend:
- gewapend beton;
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
- vezelbeton;
- spuitbeton;
- metselwerk in baksteen;
- metselwerk in betonblokken.
2. STABILITEIT
Bij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:
- de optredende gronddrukken en grondwaterdrukken;
- de lastverdeling van de tank op de groeve;
- de daklasten
De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen.
3. WATERDICHTHEID VAN DE GROEVE
De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken.
4. VLOEISTOFDICHTHEID
Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten.
5. AANBEVELING
Onverminderd de boven vermelde voorschriften kan men zich inspireren op de Regels van goed vakmanschap voor het bouwen van opslagplaatsen voor mengmest in bijlage 4, hoofdstuk I.
6. OPVULING VAN DE GROEVE
Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren. Zo mag de eventuele opvulgrond geen as, gepollueerde of zure grond, steenafval, organisch afval of hoge zoutconcentraties bevatten. De opvulling van de groeve is verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor houders van thermohardende kunststoffen dient er op gelet dat het aanvulmateriaal geen elementen bevat elke kunnen aanleiding geven tot mechanische beschadiging van de wand, of dat het materiaal inert is t.o.v. de opgeslagen vloeistof en het materiaal van de wanden en vloeren.
7. CODES VAN GOEDE PRAKTIJK
```

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 2
Criteria voor de indeling van genetisch gemodificeerde micro-organismen en organismen in risicoklasse 1
A. Micro-organismen
B. Dieren
C. Genetisch gemodificeerde micro-organismen
Een genetisch gemodificeerd micro-organismen wordt ondergebracht in risicoklasse 1 als aan al de volgende criteria voldaan is.
i) Het ouder- of gastheermicro-organisme mag niet pathogeen zijn voor de mens, voor dieren of planten.
ii) De vector en het insert moeten van die aard zijn dat ze het genetisch gemodificeerde micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan verwekken bij de mens, bij dieren of planten of een negatief effect kan hebben op het leefmilieu.
Voor de interpretatie van deze drie vooropgestelde criteria worden de hiernavolgende richtsnoeren gebruikt.
1° De criteria i) tot en met ii) hebben betrekking op immunocompetente mensen en gezonde dieren of planten.
2° Met betrekking tot criterium i) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het ouder- of gastheermicro-organisme schadelijke effecten kan hebben op het leefmilieu of een ziekte kan verwekken bij dier- of plantensoorten, moet het leefmilieu in acht genomen worden dat vermoedelijk wordt blootgesteld aan dit GGM.
b) Niet-virulente stammen van erkende pathogene soorten kunnen beschouwd worden als onwaarschijnlijk voor het veroorzaken van ziekten en dus voldoen aan criterium i). In dat geval moet aan minstens een van de volgende voorwaarden voldaan zijn:
1) de niet-virulente stam heeft een voorgeschiedenis van een vaststaand veilig gebruik in het laboratorium en/of in de industrie en geen negatieve impact heeft op de gezondheid van de mens, van dier- en plantensoorten;
2) de stam is op irreversibele wijze deficiënt in genetisch materiaal dat de virulentie bepaalt, of draagt stabiele mutaties die de virulentie voldoende verminderen.
Als het niet essentieel is alle virulentiedeterminanten te verwijderen van een pathogeen, moet speciale aandacht besteed worden aan genen die voor toxines coderen en aan virulentiedeterminanten die gecodeerd worden door plasmiden of fagen. In deze omstandigheden is een beoordeling geval per geval noodzakelijk.
c) De gastheer- of ouderstam/cellijn mag geen bekende contaminerende biologische agentia bevatten (symbionten, mycoplasmen, virussen, viroïden, enz.) die potentieel schadelijk zijn.
3° Met betrekking tot criterium ii), worden de hieronder opgesomde richtsnoeren nageleefd.
```

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
a) De vector/het insert mag geen genen bevatten die coderen voor een actief eiwit of transcript (bijvoorbeeld virulentiedeterminanten, toxines, enz.) in een hoeveelheid of in een zodanige vorm dat dit het genetisch gemodificeerd micro-organisme belast met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten. In ieder geval, als de vector/het insert sequenties bevat die schadelijke eigenschappen tot expressie kunnen brengen in sommige micro-organismen, maar die het micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten of negatieve effecten kan hebben op het leefmilieu, mag de vector/ het insert niet zelfoverdraagbaar zijn en moet deze/dit moeilijk te mobiliseren zijn.
b) Bij activiteiten op grote schaal moeten de volgende punten in acht genomen worden:
1) vectoren mogen niet zelfoverdraagbaar zijn, noch bestaan uit functionele overdraagbare sequenties. Zij moeten weinig mibiliseerbaar zijn;
2) om te beslissen of een vector/insert het genetisch gemodificeerd micro-organisme belast met een fenotype dat een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, is het belangrijk om ervoor te zorgen dat de vector of het insert goed gekarakeriseerd is of dat de grootte ervan zo veel mogelijk beperkt blijft tot de genetische sequenties die noodzakelijk zijn voor het uitoefenen van de nagestreefde functie.
4° Met betrekking tot criterium iii) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het genetisch gemodificeerd micro-organisme een ziekte kan veroorzaken bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, moet het leefmilieu in acht genomen worden dat vermoedelijk blootgesteld kan worden aan het GGM.
b) Bij activiteiten op grote schaal moeten, naast criterium iii), ook de volgende punten in acht genomen worden:
1) het genetisch gemodificeerd micro-organisme mag geen resistentiemerkers overdragen op micro-organismen of organismen, als dergelijke overdracht de ziektebehandeling zou benadelen;
2) het genetisch gemodificeerd mircro-organisme moet in de inrichting even veilig zijn als het gastheer- of oudermicro-organisme of organisme, of eigenschappen bezitten die zijn overleving en genenoverdracht beperken;
3) het genetisch gemodificeerd micro-organisme mag niet sporulerend zijn of zijn sporulatiemechanisme moet zodanig gewijzigd zijn dat zijn sporulatiecapaciteit maximaal beperkt is of zijn sporulatiefrequentie tot een minimum beperkt is.
c) Andere GGM’s die ondergebracht kunnen worden in risicoklasse 1, op voorwaarde dat zij geen negatieve effecten hebben op het leefmilieu en voldoen aan de vereisten van punt i), zijn de micro-organismen die opgebouwd zijn uitgaande van één enkel prokaryoot gastheerorganisme (met inbegrip van zijn eigen plasmiden, springende genen en virussen), of uitgaande van één enkel eukaryoot gastheerorganisme (met inbegrip van zijn chloroplasten, mitochondria, plasmiden, maar met uitsluiting van virussen), of volledig bestaan uit genensequenties afkomstig van verschillende soorten die deze sequenties uitwisselen via bekende fysiologische processen. Vooraleer te beslissen of deze GGM’s ondergebracht kunnen worden in risicoklasse 1, moet nagegaan worden of zij vrijgesteld kunnen worden van het huidige besluit op grond van de bepalingen van bijlage 1.5.1.1.B, punt 4), rekening houdend met het feit dat zelfkloning beantwoordt aan het verwijderen van een nucleïnzuur uit een cel of organisme, gevolgd door herinbrengen van hetzelfde nucleïnezuur of een gedeelte ervan - met of zonder enzymatische, scheikundige of mechanische stap - in dezelfde cel (of cellijn) of in cellen van fylogenetisch nauwverwante soorten die op natuurlijke wijze genetisch materiaal uitwisselen met de donorsoorten.
B Transgene dieren
Deze criteria worden bepaald door de technisch deskundige.
C Transgene planten
Deze criteria worden bepaald door de technisch deskundige.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 4
Referentielijsten en biologische risicoklassen van bepaalde micro-organismen en organismen (inclusief taxonomische synoniemen) als zodanig of als donor of recipiënt van genen bestemd voor ingeperkt gebruik in het laboratorium
Inhoudsopgave
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-1ed75e5ee943caa77491675e (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9eaa6417147cdff8f336ea07 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
Het lekdetectiesysteem beantwoordt aan bijlage 5.17.3.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1fd32894eb36b151289094b8 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fd14e126b5b4dc90e1e4c924 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cb61e6c6bf152134f3967db (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem beantwoordt aan bijlage 5.17.3.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d79843a422a20cd31df8f708 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2066abc0cb4ccb55f3260cb9 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-031d37c4d7eed075efe82da0 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 8. (vanaf 2025-01-01)
In artikel 5.6.1.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b0062133dd32db440003ca3b (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 9. (vanaf 2025-01-01)
In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-2b4b3c12820702c9add7a35b (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 10. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e0c19538501f2c090de0ecbb (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 34. (vanaf 2025-01-01)
In artikel 5.17.4.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d64add1b5dc1e4c50ff618aa (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART 35. (vanaf 2025-01-01)
```

