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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 }
]
```

## lk-4585fe5e-378c-4f4b-80b4-01b43155bd29

- inputSha256: `466a4a3c0789817d988ebbe2134e41e85ca325e8205813798b094e4ab6ebbaac`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5aad5a169ef4ab805f377136 (context), brussels-planning-code-cobat-2004/p-2512de123ec4d9030f21e1d1 (cited), brussels-planning-code-cobat-2004/p-0f8b7c11cea818a63367f25d (context), brussels-planning-code-cobat-2004/p-d6b0a1409dc6339dd6fad51e (context), brussels-planning-code-cobat-2004/p-8e046f08c9b193c525444bec (cited), brussels-planning-code-cobat-2004/p-4a5ba7c3adb3bda19244ad5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4585fe5e-378c-4f4b-80b4-01b43155bd29","kind":"financial","title":"Brussels CoBAT art. 240, § 4: within the limits of budget appropriations, the Region may contribute to the cost of conserving small heritage (art. 206, 11°, which includes exceptional exterior joinery forming part of the street facade of the building), on conditions set by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e046f08c9b193c525444bec","quote":"b) uitzonderlijk buitenschrijnwerk dat deel uitmaakt van de gevel van het gebouw aan de straatzijde;"}],"actor":{"text":"The Brussels-Capital Region (granting). Art. 240, § 4 does not name the beneficiary; the conditions are set by the Government.","evidenceIds":["e1"]},"action":{"text":"May contribute to the cost of conserving small heritage, on conditions set by the Government.","evidenceIds":["e1"]},"conditions":[{"text":"Only within the limits of budget appropriations.","evidenceIds":["e1"]},{"text":"The object is small heritage as defined in art. 206, 11°: among others, exceptional exterior joinery forming part of the street facade of the building (11°, b)).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","Art. 206, 11° also lists as small heritage (a)) particularly remarkable decorative elements added to the structure of the building and fixed to the street facade, the door or the windows, particularly remarkable elements adorning the street-side facade structures, and particularly remarkable elements forming an integral part of the enclosure or decoration of street-side front gardens, and (c)) trees entered in the inventory of the immovable heritage of arts. 207 to 209; only point b) is quoted here.","Art. 241 leaves to the Government the conditions for granting the subsidy of art. 240, the application file, the procedure and the financial contributions of the Region and the municipality; those Government decrees were not read, so the rates, eligible costs and procedure are unknown here. No entitlement follows from the article alone.","The contribution of the Region and the municipality to conservation works on a protected property (art. 240, § 1) is held in lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed.","LR5 improvement 2026-12-25: split from the compound record lk-efea4d7b-4465-4963-80d7-16e3825658c2 after the blind Opus final reviews claude-w25-rev-a (SPLIT, MAJOR) and claude-w25-rev-b (MINOR, optional split) (package lp-a8d19cb41c2add3363c3084c); this record holds art. 240, § 4. The § 4 quotation is taken unchanged from the original; the art. 206, 11°, b) quotation was added from the archived definition article, and both were re-read with art. 241.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-efea4d7b-4465-4963-80d7-16e3825658c2","evidenceIds":["e1"],"note":"Atomic successor: art. 240, § 4, contribution of the Region to the conservation of small heritage."}]}
```

## lk-49859f35-9d34-49b2-938e-2713be68ba41

- inputSha256: `b402d066979fae4ecdb3f9107bad658c79498dc84432e0f6c78010f58b42fbae`
- dependencyDigests: `{"lk-e402136b-c00f-49e4-83a6-37285d059bd8": "379567485ec9a5e8eca5018fb79644d027b9d1292a3b1c692269938e0a06b775"}`
- passages: flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (context), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (context), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (context), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (cited), mvp-contractor-information-sheet/p-694bd42d193569c5c8132947 (context), mvp-guidance-windows-doors/p-22df52f0f244a7c5126deda3 (context), mvp-guidance-windows-doors/p-37f9873a98d50f618aeeaf7b (cited), mvp-guidance-windows-doors/p-404256a5f613849e7f17f9b9 (cited), mvp-guidance-windows-doors/p-f1ecb80745ee662252f2a9ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49859f35-9d34-49b2-938e-2713be68ba41","kind":"obligation","title":"Mijn VerbouwPremie windows and doors, contested glazing-only fallback (guidance, not law): the contractor information sheet (published 1 June 2026) says that if the minimum ventilation requirements are not met the applicant can get a premium only for the glazing and not for the joinery; the agency's windows page limits that fallback to applications up to 30 June 2025 and, for applications from 1 July 2025, grants no premium in the category; the binding wording read (art. 5.189, § 2, first paragraph, 3°, a) and d), and fourth paragraph of the Besluit Vlaamse Codex Wonen van 2021, version from 1 January 2026) provides no such fallback, so its reading, the ventilation requirement held in lk-e402136b-c00f-49e4-83a6-37285d059bd8 as a condition of 3°, a) and b) works, is the default; the conflict between the two guidance documents is not settled","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:\n1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;\n2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het"},{"id":"e10","sourceId":"mvp-guidance-windows-doors","passageId":"p-37f9873a98d50f618aeeaf7b","quote":"Voor aanvragen Mijn VerbouwPremie tot en met 30 juni 2025:"},{"id":"e11","sourceId":"mvp-guidance-windows-doors","passageId":"p-37f9873a98d50f618aeeaf7b","quote":"Als u niet aan die ventilatievoorwaarden voldoet, kunt u enkel een premie krijgen voor de nieuwe geplaatste hoogrendementsbeglazing"},{"id":"e12","sourceId":"mvp-guidance-windows-doors","passageId":"p-404256a5f613849e7f17f9b9","quote":"Voor aanvragen Mijn VerbouwPremie vanaf 1 juli 2025:"},{"id":"e13","sourceId":"mvp-guidance-windows-doors","passageId":"p-404256a5f613849e7f17f9b9","quote":"Voldoet uw woning niet aan de ventilatie-eisen? Dan krijgt u geen premie in deze categorie van werken."},{"id":"e14","sourceId":"mvp-guidance-windows-doors","passageId":"p-404256a5f613849e7f17f9b9","quote":"enkel het plaatsen van hoogrendementsbeglazing in bestaand schrijnwerk in een eengezinswoning of appartement;"}],"actor":{"text":"The premium applicant, to whom the sheet's statement is addressed; the window contractor's quotes and invoices support the application.","evidenceIds":["e8","e9"]},"action":{"text":"According to the contractor information sheet (guidance), can, if the minimum ventilation requirements are not met for windows and doors with high-efficiency glazing, get a premium only for the glazing and not for the joinery. The binding wording read does not provide this fallback (see the conditions).","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"Binding text leads: art. 5.189, § 2, fourth paragraph makes one of two ventilation requirements a condition of the works of the first paragraph, 3°, a) and b) that need no planning permit and no notification under the Flemish Spatial Planning Code and whose joinery is placed in a living room, bedroom, study, playroom or similar room, and the fifth paragraph leaves the proof to the minister. That requirement is held in lk-e402136b-c00f-49e4-83a6-37285d059bd8 (DEPENDS_ON) and is not restated here as this record's rule.","evidenceIds":["e1","e2"]},{"text":"The Besluit lists glazing placed in the existing joinery as a separate work (3°, d)), to which the fourth paragraph does not refer, and art. 6, 6° of the ministerial decree of 25 February 2026 sets its glazing rules for both 3°, a) and d). No binding text read says that glazing placed with new joinery (3°, a)) may be treated as glazing in existing joinery (3°, d)) when the ventilation requirement is not met.","evidenceIds":["e3","e4","e5","e1"]},{"text":"For the energy premium of the Energiebesluit, art. 6.4.1/1, § 1 attaches one of the same ventilation requirements to new surface glazing placed with replaced joinery for premium applications filed from 1 July 2025 to 28 February 2026.","evidenceIds":["e6"]}],"timing":[{"text":"Guidance only, two readings: the agency's windows page gives the glazing-only fallback for applications up to 30 June 2025; for applications from 1 July 2025 it grants no premium in the category when the ventilation requirements are not met and, for a house or apartment, exempts from the condition only high-efficiency glazing placed in existing joinery. The contractor information sheet published on 1 June 2026 states the fallback without a date limit.","evidenceIds":["e10","e11","e12","e13","e14","e9"]}],"limitations":["Sources: Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, Codex version from 1 January 2026), Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026), ministerial decree of 25 February 2026 (mvp-technical-ministerial-decree-2026, version from 1 March 2026), all as archived; the agency's 'Informatieblad aannemers' for Mijn VerbouwPremie and Mijn VerbouwLening marked 'gepubliceerd op 1-jun-26' (SHA-256 96b5ee5d…ed9b0) and the agency's windows and doors page (mvp-guidance-windows-doors) are guidance (INSTRUCTION), not law. Whether the sheet and page are still current on 24 December 2026 was not verified.","The binding ventilation requirement is held in lk-e402136b-c00f-49e4-83a6-37285d059bd8 (DEPENDS_ON); the binding proof (art. 5 of the ministerial decree of 28 June 2022) is held in lk-35558040-4906-4204-ab1b-54d38afa8eba, and the sheet's proof routes are compared with it in lk-539db5fe-9237-4af6-801a-3a2a7a12eecc. The sheet's cost-eligibility lines on grilles and verandas are in lk-8496503d-1101-4a38-9c7b-6dce029309aa; the U value of at most 1.0 W/m²K for new glazing is held, from the Energiebesluit, in lk-c5d7f0b3-c5c1-40c5-a576-4da8d360279a.","Conflict, not settled (second reading by Fable, 10 December 2026, re-checked in this improvement): the sheet keeps the glazing-only fallback; the windows page limits it to applications up to 30 June 2025. On the wording read, the binding texts do not provide the fallback: art. 5.189, § 2, first paragraph, 3°, d) covers glazing in the existing joinery, the fourth paragraph makes a ventilation requirement a condition of 3°, a) and b) works, and no saved text says what happens to the glazing part of a 3°, a) work that fails it. Neither the sheet nor the page can change the binding text; under the project's conflict procedure the reading of the legal instrument (the requirement as a condition, no fallback stated) is the default. The point is not recorded in the open-question register; whether to record it is left to a human reviewer.","Annex IX of the Energiebesluit and part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018 were not read; what the two ventilation requirements contain is not stated here.","LR5 improvement 2026-12-24: split from the compound record lk-e04b32e1-8d02-4850-b84f-c20135304f9a, which the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ce44ec33361bd16013b1e915) found to join separate premium categories; this record holds the ventilation condition, led by the binding text, with the guidance's glazing-only fallback kept as a contested guidance reading rather than an exception. Quotations taken from the archived passages and re-read; the original keeps its text and history.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a (MINOR) and claude-w25-rev-b (MAJOR) (package lp-a8d19cb41c2add3363c3084c) found that the action restated the binding ventilation requirement already held in the ACTIVE record lk-e402136b-c00f-49e4-83a6-37285d059bd8, the title and action were recast as the guidance's glazing-only fallback compared with the binding text, and the binding requirement is kept only as a leading condition that refers to lk-e402136b. Quotations, evidence and the DEPENDS_ON edge are unchanged; the binding passages and guidance passages were re-read.","Research proposition only, not legal advice and not an executable rule; guidance is never stated as law here. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"evidenceIds":["e8"],"type":"SPLIT_FROM","target":"lk-e04b32e1-8d02-4850-b84f-c20135304f9a","note":"Atomic successor: the ventilation condition for windows and doors and the contested glazing-only fallback."},{"evidenceIds":["e1","e2"],"type":"DEPENDS_ON","target":"lk-e402136b-c00f-49e4-83a6-37285d059bd8","note":"The binding ventilation requirement of art. 5.189, § 2, fourth and fifth paragraphs is held in the target."}]}
```

## lk-efea4d7b-4465-4963-80d7-16e3825658c2

- inputSha256: `1bc21f6a311ef25fb5d662ea50a9113480d47a81627dc04f702b1858ecc38164`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5aad5a169ef4ab805f377136 (context), brussels-planning-code-cobat-2004/p-2512de123ec4d9030f21e1d1 (cited), brussels-planning-code-cobat-2004/p-0f8b7c11cea818a63367f25d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efea4d7b-4465-4963-80d7-16e3825658c2","kind":"financial","title":"Brussels CoBAT art. 240 §§ 1 and 4: the Region and the municipality concerned may contribute to the cost of conservation works on protected heritage, including works required by a heritage management plan, and the Region may, within budget limits, contribute to the conservation of small heritage, on conditions set by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Indien werken tot behoud in de zin van artikel 206, 2�, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn."}],"actor":{"text":"The Brussels-Capital Region and the municipality concerned (granting). Art. 240 does not name the beneficiary; the conditions of the contribution are set by the Government.","evidenceIds":["e1","e2"]},"action":{"text":"May contribute to the cost of conservation works on protected heritage, or of conserving small heritage, on conditions set by the Government.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are conservation works within art. 206, 2° on a protected property, or works required by a heritage management plan.","evidenceIds":["e1","e3"]},{"text":"Small heritage contributions only within the limits of budget appropriations.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The quoted text only empowers the Region and municipality; the subsidy rates, eligible costs and application procedure are in Government decrees that were not read. No entitlement follows from the article alone.","Separate power, not a condition of the contribution: under art. 240, § 2, if the owner refuses to have the necessary works of § 1 carried out, the Region or the municipality may act in its place; failing agreement with the owner, the Region, the province or the municipality may recover the costs incurred, repayment is requested by registered letter and, if the owner does not pay, recovery may be continued by the official designated by the Government, who may issue a warrant (dwangbevel).","LR5 improvement 2026-12-24: after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ce44ec33361bd16013b1e915), the § 2 substitution was removed from the conditions (with its quotation) and kept as a limitation, and the actor no longer names the owner as beneficiary, which the article does not do (art. 241 leaves the conditions of the contribution to the Government).","LR5 improvement 2026-12-25: split into lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed (art. 240, § 1) and lk-4585fe5e-378c-4f4b-80b4-01b43155bd29 (art. 240, § 4) after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-a8d19cb41c2add3363c3084c); this record is kept unchanged as the historical composite.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two separate powers of CoBAT art. 240 with different actors and objects (§ 1: Region and municipality, conservation works on a protected property; § 4: Region alone, small heritage within budget appropriations); the blind Opus final reviews claude-w25-rev-a (SPLIT) and claude-w25-rev-b (PASS, optional split) (package lp-a8d19cb41c2add3363c3084c). Original meaning and history are kept unchanged.","successorIds":["lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed","lk-4585fe5e-378c-4f4b-80b4-01b43155bd29"]}}
```

## lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed

- inputSha256: `c7268ef0c124416edbd47b79d105add9bc6bd3d972a2f7df6b6952104b06d5fe`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5aad5a169ef4ab805f377136 (context), brussels-planning-code-cobat-2004/p-2512de123ec4d9030f21e1d1 (cited), brussels-planning-code-cobat-2004/p-0f8b7c11cea818a63367f25d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed","kind":"financial","title":"Brussels CoBAT art. 240, § 1: where conservation works within art. 206, 2° must be carried out on a protected property belonging to the immovable heritage, or works on a protected property are required by a heritage management plan, the Region and the municipality concerned may contribute to the cost of those works, on conditions set by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Indien werken tot behoud in de zin van artikel 206, 2�, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn."}],"actor":{"text":"The Brussels-Capital Region and the municipality concerned (granting). Art. 240, § 1 does not name the beneficiary; the conditions of the contribution are set by the Government.","evidenceIds":["e1"]},"action":{"text":"May contribute to the cost of conservation works on a protected property, on conditions set by the Government.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works are conservation works within art. 206, 2° that must be carried out on a protected property belonging to the immovable heritage, or works on a protected property that a heritage management plan within chapter VIbis requires.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","Art. 241 leaves to the Government the conditions for granting the subsidy of art. 240, the application file, the procedure and the financial contributions of the Region and the municipality; those Government decrees were not read, so the rates, eligible costs and procedure are unknown here. No entitlement follows from the article alone.","Separate power, not a condition of the contribution: under art. 240, § 2, if the owner refuses to have the necessary works of § 1 carried out, the Region or the municipality may act in its place; failing agreement with the owner, the Region, the province or the municipality may recover the costs incurred, repayment is requested by registered letter and, if the owner does not pay, recovery may be continued by the official designated by the Government, who may issue a warrant (dwangbevel).","The separate power of the Region alone, within budget appropriations, to contribute to the cost of conserving small heritage (art. 240, § 4) is held in lk-4585fe5e-378c-4f4b-80b4-01b43155bd29.","LR5 improvement 2026-12-25: split from the compound record lk-efea4d7b-4465-4963-80d7-16e3825658c2 after the blind Opus final reviews claude-w25-rev-a (SPLIT, MAJOR) and claude-w25-rev-b (MINOR, optional split) (package lp-a8d19cb41c2add3363c3084c); this record holds art. 240, § 1. Quotations taken unchanged from the original and re-read in the archived Justel text of art. 240 and art. 241.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-efea4d7b-4465-4963-80d7-16e3825658c2","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 240, § 1, contribution of the Region and the municipality to conservation works on a protected property."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004 p-5aad5a169ef4ab805f377136 (context by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29, lk-efea4d7b-4465-4963-80d7-16e3825658c2, lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
Art. 239/2. [1 Eenieder kan kennis nemen van het register van het onroerend erfgoed via de website die daartoe door de administratie wordt gecre�erd en bijgehouden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 194, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V. - Beheer, werken en toelagen.
```

### brussels-planning-code-cobat-2004 p-2512de123ec4d9030f21e1d1 (cited by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29, lk-efea4d7b-4465-4963-80d7-16e3825658c2, lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
Art. 240.� 1. Indien werken tot behoud in de zin van artikel 206, 2�, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld.
[1 Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn.]1
� 2. Ingeval de eigenaar weigert de nodige werken bedoeld in � 1 te doen uitvoeren, kan het Gewest of de gemeente in zijn plaats treden. De gemeente krijgt de toelagen die door het Gewest worden toegekend.
Bij gebrek aan overeenstemming met de eigenaar, kunnen het Gewest, de provincie of de gemeente de gedane kosten terugvorderen.
De terugbetaling van deze kosten wordt door het Bestuur gevraagd bij een ter post aangetekende brief.
[4 Wanneer de eigenaar in gebreke van betaling blijft, kan de invordering van de kosten door de door de regering aangewezen ambtenaar worden verder gezet. Deze ambtenaar kan dan een dwangbevel uitvaardigen. Het uitgevaardigde dwangbevel wordt door voornoemde ambtenaar geviseerd en uitvoerbaar verklaard.]4
� 3. [5 Wanneer het op de bewaarlijst ingeschreven of beschermde goed eigendom is van een natuurlijke persoon of privaatrechtelijke rechtspersoon, kan die, in plaats van de werkzaamheden uit te voeren die nodig zijn voor het behoud van de integriteit van het goed, eisen dat het Gewest zijn goed onteigent. Het onderhavige lid is slechts van toepassing indien de natuurlijke persoon of privaatrechtelijke rechtspersoon vaststelt dat de werken niet het gevolg zijn van het niet-naleven van de verplichtingen die door artikel 214 worden opgelegd.
Tenzij anders is overeengekomen tussen de betrokken partijen, geldt de onteigening voor het gehele goed, ook al is het slechts voor een deel op de bewaarlijst ingeschreven of beschermd, voor zover het op de bewaarlijst ingeschreven of beschermde deel een wezenlijk bestanddeel van het onroerende erfgoed uitmaakt, en voor het terrein dat er noodzakelijk bij behoort.]5
[1 � 4. Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering.]1
[3 � 5. Binnen de perken van de begrotingskredieten, kan het Gewest zelf iedere sensibiliseringsmaatregel organiseren in de zin van artikel 206, 12� of optreden ter ondersteuning van initiatieven die uitgaan van derden. De Regering kan bovendien subsidies toekennen voor enige andere sensibiliseringsmaatregel in de voormelde zin, georganiseerd door een natuurlijke of rechtspersoon. De Regering is gemachtigd zowel de inhoudelijke als de procedurele regels vast te leggen voor de toekenning van deze subsidies.]3
[5 � 6. Een schadevergoeding ten laste van het Gewest is aangewezen indien louter vanwege het goedkeuren van een definitief beschermingsbesluit van het goed als landschap in de zin van artikel 206, 1�, c), het gebruik wordt verhinderd van een niet-vervallen bouw- of verkavelingsvergunning die voorafgaandelijk werd afgeleverd aan de eigenaar van een voor de bouw bestemd goed. Onder definitief beschermingsbesluit moet worden verstaan, een beschermingsbesluit dat niet meer vatbaar is voor enig beroep of waarvan de beroepsmogelijkheid of -mogelijkheden door een definitieve beslissing zijn verworpen.
De waardevermindering die voor schadeloosstelling in aanmerking komt, dient te worden geraamd als het verschil tussen enerzijds de waarde van dat goed op het ogenblik van de verwerving, geactualiseerd tot op de dag van het ontstaan van het recht op schadevergoeding en verhoogd met de v��r het definitief van kracht worden van het beschermingsbesluit gedragen lasten en kosten, en anderzijds de waarde van dat goed op het ogenblik van het ontstaan van het recht op schadevergoeding.
Het recht op schadevergoeding ontstaat op de dag waarop het beschermingsbesluit van het goed als landschap definitief wordt. De Regering bepaalt de nadere regels voor de uitvoering van dit artikel, onder meer wat de vaststelling van de waarden van het goed en de actualisering ervan betreft. De waardevermindering van het goed volgend uit het bouw- of verkavelingsverbod, moet evenwel zonder vergoeding gedoogd worden ten belope van twintig ten honderd van die waarde.
Aan de verplichting tot schadevergoeding kan worden voldaan door een met redenen omkleed besluit van de Regering waarin de opheffing van de bescherming van het goed overeenkomstig artikel 239 beslist wordt.
De aanvragen tot betaling van vergoedingen, ongeacht het bedrag ervan, behoren tot de bevoegdheid van de rechtbanken van eerste aanleg. Alle op dat stuk gewezen vonnissen, behalve de voorbereidende, zijn vatbaar voor beroep.
De aanvragen vervallen ��n jaar na de dag waarop het recht op schadevergoeding ontstaat overeenkomstig het derde lid.
Elke schadeloosstelling die werd betaald in uitvoering van onderhavige bepaling zal moeten worden terugbetaald, verhoogd met de tegen het wettelijke tarief berekende interest, indien de bescherming van het goed zou worden opgeheven.]5
[5 � 7. Onverminderd de regels betreffende de bescherming van de persoonlijke levenssfeer, kunnen de goederen waarvoor werd beslist tot een financi�le tussenkomst overeenkomstig � 1 of � 4 het voorwerp uitmaken van publicaties in het kader van de sensibilisering die is bedoeld in artikel 206, 12�.]5
----------
(1)<ORD 2009-05-14/09, art. 110, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-0f8b7c11cea818a63367f25d (context by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29, lk-efea4d7b-4465-4963-80d7-16e3825658c2, lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
(2)<ORD 2013-03-15/02, art. 10, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 11, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2012-12-21/59, art. 60, 012; Inwerkingtreding : 01-01-2013>
(5)<ORD 2017-11-30/19, art. 195, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d6b0a1409dc6339dd6fad51e (context by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004 p-8e046f08c9b193c525444bec (cited by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29)

```text
Art. 206.Voor de toepassing van deze titel (430) moet worden verstaan onder :
1� onroerend erfgoed : het geheel van de onroerende goederen met een historische, archeologische, artistieke, esthetische, wetenschappelijke, sociale, technische [3 landschappelijke, stedenbouwkundige]3 of volkskundige waarde, te weten :
a) als monument : elk [3 bijzonder]3 merkwaardig werk, met inbegrip van de uitrusting of decoratieve elementen die er integrerend deel van uitmaken;
b) als geheel : iedere groep van onroerende goederen die een stedelijk geheel of een dorpsgeheel vormt dat voldoende samenhangend is om topografisch te worden afgebakend en merkwaardig is door zijn homogeniteit of doordat het in zijn omgeving is ge�ntegreerd;
c) als landschap : elk werk van de natuur of van de mens of van beide samen, met geen of gedeeltelijke bebouwing en dat een ruimtelijke samenhang vertoont;
d) als archeologische vindplaats : elk terrein, geologische formatie, gebouw, geheel of landschap dat archeologische goederen bevat of kan bevatten;
2� behoud : het geheel van de maatregelen gericht op het identificeren, de studie, de bewaring, de vrijwaring, de bescherming, het onderhoud, het beheer, de restauratie, het verstevigen, de herbestemming en het tot zijn recht doen komen van het onroerende erfgoed, teneinde het te integreren in het hedendaagse leven en het te behouden in een passende omgeving;
3� vrijwaringszone van het onroerende erfgoed : de zone rondom een monument, een geheel, een landschap of een archeologische vindplaats, waarvan de omtrek wordt vastgesteld volgens de vereisten van de vrijwaring van de omgeving van het onroerende erfgoed;
4� eigenaar : de natuurlijke persoon, de privaatrechtelijke of publiekrechtelijke rechtspersoon, houder van een eigendomsrecht, van een vruchtgebruik, van een erfpacht of een recht van opstal op een goed dat tot het onroerende erfgoed behoort, of indien een vrijwaringszone wordt afgebakend, op een onroerend goed gelegen in deze zone;
5� archeologische goederen : alle overblijfselen, voorwerpen en andere sporen van de mens, van zijn activiteiten of van zijn natuurlijke habitat, die een getuige zijn van vervlogen tijden of beschavingen en waarvoor de voornaamste of ��n van de voornaamste wetenschappelijke informatiebronnen uit de archeologische onderzoeksmethoden afkomstig is;
6� prospectie : handeling bestemd om een archeologische site te lokaliseren zonder er wijzigingen aan aan te brengen;
7� peiling : handeling die een wijziging van de toestand van een site inhoudt, om zich een beeld te vormen van het bestaan, de aard, de uitgestrektheid of de toestand van een archeologische site;
8� opgravingen : het geheel van de handelingen en werken met het oog op de exploratie, de analyse en de studie in situ van het geheel of een deel van een archeologische site;
9� ontdekkingen : het blootleggen van archeologische goederen op een andere manier dan via opgravingen of peilingen.
[1 10� [2 ...]2;
11� [3 klein erfgoed :
a) de bijzonder opmerkelijke sierelementen toegevoegd aan de structuur van het gebouw, bevestigd aan de straatgevel, aan de deur of aan de ramen zoals deurbellen, brievenbussen, glas-in-lood en handgrepen, de bijzonder opmerkelijke elementen die de gevelstructuren aan de straatzijde van het gebouw tooien zoals figuratieve of abstracte kunstwerken uitgevoerd in sgraffiti of polychrome betegeling of met behulp van ongeacht welke behandeling van gevelmaterialen, die bijdragen tot de verfraaiing of de identiteit van de gevel, en de bijzonder opmerkelijke elementen die integraal deel uitmaken van de omheining of de decoratie van de aan de straatzijde gelegen voortuintjes;
b) uitzonderlijk buitenschrijnwerk dat deel uitmaakt van de gevel van het gebouw aan de straatzijde;
c) bomen die zijn ingeschreven in de in artikel 207 tot 209 bedoelde inventaris van het onroerend erfgoed.]3]1
[2 12� sensibilisering : elke maatregel die als doel heeft het bewustzijn van het publiek voor de bescherming van het onroerend erfgoed op te wekken of te vergroten, inzonderheid middels educatie- en informatieprogramma's en iedere andere maatregel om de opleiding te bevorderen voor de verschillende beroepen en ambachten die een rol spelen in het behoud van het onroerend erfgoed en om het wetenschappelijk onderzoek ter zake aan te moedigen.]21 (432)
```

### brussels-planning-code-cobat-2004 p-4a5ba7c3adb3bda19244ad5a (context by lk-4585fe5e-378c-4f4b-80b4-01b43155bd29)

```text
----------
(1)<ORD 2009-05-14/09, art. 101, 005; En vigueur : 55-55-555 en uiterlijk op : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 9, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2017-11-30/19, art. 185, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK II. [1 - De inventaris van het onroerende erfgoed.]1
----------
(1)<ORD 2017-11-30/19, art. 186, 025; Inwerkingtreding : 01-09-2019>
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal vierkante meter isolatiemateriaal;
15) de dikte van het geplaatste isolatiemateriaal;
16) de Rd-waarde van het geplaatste isolatiemateriaal;
17) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
18) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 5.189, §2, 4°, a), van het Besluit Vlaamse Codex Wonen 2021 juncto artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
f) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
g) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
h) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
10) de datum waarop de werken werden uitgevoerd;
11) de soort, het merk en het type van het isolatiemateriaal;
12) de kostprijs van het materiaal en de plaatsing;
13) het aantal vierkante meter isolatiemateriaal;
14) de dikte van het geplaatste isolatiemateriaal;
15) de Rd-waarde van het geplaatste isolatiemateriaal;
16) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
17) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
h) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
i) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
k) beglazing geplaatst in veranda's komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
13) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met
ventilatieroosters in de ramen
de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale
ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het
schrijnwerk. Zie voor meer informatie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-
verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
- https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
- plaatsing van volle buitendeuren
- plaatsing van borstweringen of balustrades bij lage ramen mits plaatsing hoogrendementsglas
- voorzetramen met beglazing die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
- afbraak en afvoer van oude ramen, vensters en buitendeuren en van oude borstweringen en balustrades bij
lage ramen
- plaatsing van nieuwe venstertabletten en dorpels bij nieuw schrijnwerk (met hoogrendemenstglas of volle
buitendeur)
- bijwerken van pleisterwerk en terugplaatsen van rolluiken
KOMT NIET IN AANMERKING
- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)
- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de
toegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de
```

### mvp-contractor-information-sheet p-694bd42d193569c5c8132947 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
woning)
- deuren of schuiframen die de hoofdwoning scheiden van een bijbouw behalve als die bijbouw een veranda
is
- schilderwerken buitenschrijnwerk
- plaatsing (garage)poorten, vliegenramen en -deuren, rolluiken, zonwering, sierluiken,…
- toegangsdeuren van een appartement die zich niet bevinden aan de buitenkant van het gebouw (=
binnendeuren).
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- glas: merk, type en oppervlakte, Ug-waarde
- volle buitendeur: type en oppervlakte, U-waarde
Voorbereidingswerken isolatie
KOMT IN AANMERKING
Vochtbestrijding:
- behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te
injecteren met producten die de muur waterdicht maken
- behandeling van ondergrondse muren tegen insijpelend vocht
- behandeling van muren tegen kelder- of huiszwam (zoals verwijderen van het aangetaste hout, reinigen van
de aangetaste delen, chemisch behandelen van de oppervlakken, vervangen van het verwijderde hout)
- afkappen van pleisterwerk i.f.v. injectiewerken
- natte of droge bepleistering (gips - bv. gyproc, kalk of leem) i.f.v de werken voor vochtbestrijding
```

### mvp-guidance-windows-doors p-22df52f0f244a7c5126deda3 (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
vloerisolatie;
warmtepomp;
zonneboiler
komt in aanmerking voor de BENO-pass als er voor de woning of het appartement reeds een BENO-pass werd geactiveerd. Indien voor de woning of het appartement voor 1 juli 2022 geen premie werd aangevraagd en goedgekeurd bij Fluvius voor een eerste investering waarvan de laatste factuur dateert van 2021, kan de BENO-pass niet meer geactiveerd worden.
Wat als ik niet aan de ventilatievoorwaarde voldoe?
```

### mvp-guidance-windows-doors p-37f9873a98d50f618aeeaf7b (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
Voor aanvragen Mijn VerbouwPremie tot en met 30 juni 2025:
Eigenaar-bewoners uit de laagste of middelste inkomenscategorie en verhuurders aan een woonmaatschappij kunnen Mijn VerbouwPremie aanvragen voor het afbreken en het plaatsen van ramen en buitendeuren met hoogrendementsbeglazing (glas + schrijnwerk) als aan een aantal ventilatievoorwaarden zijn voldaan op het moment van de premieaanvraag. Als u niet aan die ventilatievoorwaarden voldoet, kunt u enkel een premie krijgen voor de nieuwe geplaatste hoogrendementsbeglazing, zoals deze geldt voor eigenaar-bewoners uit de hoogste inkomenscategorie. In plaats van een 35% of 25% van het factuurbedrag (met een maximum van 5.500 euro) krijgt u dan enkel de premie voor de hoogrendementsbeglazing van 16 euro per m² glas.
```

### mvp-guidance-windows-doors p-404256a5f613849e7f17f9b9 (cited by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
Voor aanvragen Mijn VerbouwPremie vanaf 1 juli 2025:
Bij het plaatsen van nieuw buitenschrijnwerk met hoogrendementsbeglazing in een eengezinswoning of een appartement moet de premiewoning voldoen aan de ventilatievoorwaarde op het moment van de premieaanvraag. Dit geldt voor aanvragen van alle inkomenscategorieën/doelgroepen. Voldoet uw woning niet aan de ventilatie-eisen? Dan krijgt u geen premie in deze categorie van werken.
Voor aanvragen vanaf 1 juli 2025 geldt de ventilatievoorwaarde niet bij:
enkel het plaatsen van hoogrendementsbeglazing in bestaand schrijnwerk in een eengezinswoning of appartement;
plaatsen van hoogrendementsbeglazing met nieuw schrijnwerk in de gemeenschappelijke delen van een appartementsgebouw
plaatsen van hoogrendementsbeglazing met nieuw schrijnwerk in een niet-woongebouw.
Moet ik renovatiewerken melden aan het kadaster?
Sommige renovatiewerken moet u spontaan en verplicht melden aan het kadaster (aangifteformulier 43B). Informeer u grondig over welke renovatiewerken u moet melden en wanneer u dit moet doen. Mijn VerbouwPremie stuurt geen gegevens door naar het kadaster.
```

### mvp-guidance-windows-doors p-f1ecb80745ee662252f2a9ba (context by lk-49859f35-9d34-49b2-938e-2713be68ba41)

```text
Spontane aangifte is verplicht
Als u een bestaande woning grondig verbouwt, dan wordt het kadastraal inkomen van de woning (her)berekend. U moet zelf het Kadaster op de hoogte brengen binnen de 30 dagen na de voltooiing van de verbouwingswerken (vergroting, transformatie, samenvoeging met of splitsing van een ander onroerend goed).
```

