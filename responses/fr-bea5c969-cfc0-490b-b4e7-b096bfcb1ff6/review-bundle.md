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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 9de208526f0dba115128471d08f089577621b602"
 }
]
```

## lk-0d7638cf-46a8-4963-8bd3-efc28064f58a

- inputSha256: `b107e0a2ff0fc8a11cca9999d50dd6a863d001f9905518e1453fc66161a4d972`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (context), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (cited), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d7638cf-46a8-4963-8bd3-efc28064f58a","kind":"financial","title":"Antwerp LEZ day pass fee 2026-2027 (price regulation art. 5): EUR 45 per issued day pass, excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle concerned or, where applicable, the applicant for access to the low-emission zone; they are jointly and severally liable for the fee (art. 9).","evidenceIds":["e4"]},"action":{"text":"Pay the fee of EUR 45 per issued LEZ day pass, for all motor vehicles. The rate excludes VAT and follows the applicable VAT rules (art. 1).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"A LEZ day pass as referred to in chapter 5 of the Antwerp LEZ regulation is issued for the vehicle.","evidenceIds":["e5","e1"]},{"text":"The fee is levied on the services provided to vehicles that, under the Flemish Government decree on low-emission zones, have no access to the Antwerp low-emission zone (art. 1).","evidenceIds":["e2"]}],"timing":[{"text":"The price regulation applies from 1 January 2026 for a period ending on 31 December 2027 (art. 1).","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 45 per issued LEZ day pass, excluding VAT.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","The eligibility, purchase limits and validity of the day pass are set in chapter 5 of the LEZ regulation, which this record does not state. Refund of a day pass is in art. 8 of the price regulation (lk-441c3765-7ee3-4612-8430-c707b0b82b43).","Split on 25 December 2026 from lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31; this record states only the art. 5 day-pass fee. The late-registration fee of art. 6 is in lk-b43240ac-5d39-4fab-9abe-19606bedc483.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","evidenceIds":["e1"],"note":"Atomic successor: the art. 5 day-pass fee."}]}
```

## lk-472c2d62-7207-4e5c-ad77-4c55ff919c13

- inputSha256: `09f655e24c096aa346300786d923675e258a75d54eded610e2435a8ee82f6e26`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472c2d62-7207-4e5c-ad77-4c55ff919c13","kind":"deadline","title":"Premium for archaeological research of human inhumation remains (Government decree art. 11.11.8, first paragraph): the agency may ask for missing items within 30 days; not adding them in time is a deemed refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte."}],"actor":{"text":"The agency, which checks the premium application, and the applicant for the premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"action":{"text":"The agency checks whether the application meets the conditions of art. 11.11.6. If the application is incomplete, the agency may ask the applicant in writing to add the missing data or documents and set the term for doing so. If the applicant does not add them within that term, the application is deemed refused, and the agency informs the applicant of this in writing.","evidenceIds":["e1"]},"conditions":[{"text":"The application is incomplete.","evidenceIds":["e1"]}],"timing":[{"text":"The agency's request must be made within 30 days, starting on the day after the day the application was filed.","evidenceIds":["e1"]},{"text":"The applicant adds the missing data or documents within the term that the agency sets.","evidenceIds":["e1"]}],"quantities":[{"text":"30 days for the agency's request for missing data or documents.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Split on 25 December 2026 from lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec; this record states only the first paragraph of art. 11.11.8 (completeness request and deemed refusal). The 90-day decision term of the second paragraph is in lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","evidenceIds":["e1"],"note":"Atomic successor: the completeness request and deemed refusal of art. 11.11.8, first paragraph."}]}
```

## lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31

- inputSha256: `fbd36a9c0aa70e9f73793dea823615530d66464bc092d13302e4543097f9e507`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (context), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (cited), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (cited), antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","kind":"financial","title":"Antwerp LEZ day pass and late registration fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-8cc0195d918f2709bf13580e","quote":"voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"}],"actor":{"text":"Applicant for a day pass or late registration in the scope of Articles 5 and 6.","evidenceIds":["e1"]},"action":{"text":"The day pass costs EUR 45 per issued pass; qualifying late registration costs EUR 75 per registration, with the Article 1 VAT caveat.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"EUR 45 per issued LEZ day pass.","evidenceIds":["e1","e3"]},{"text":"EUR 75 per late registration.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not an administrative fine or an unlimited admission entitlement. Check the cross-referenced LEZ regulation for eligibility, limits and deadlines.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-25: split into lk-0d7638cf-46a8-4963-8bd3-efc28064f58a (art. 5 day-pass fee) and lk-b43240ac-5d39-4fab-9abe-19606bedc483 (art. 6 late-registration fee) because it combined two separately amendable fees; the successors also name the art. 9 debtors."],"lifecycle":{"state":"SPLIT","reason":"Arts. 5 and 6 of the Antwerp LEZ price regulation 2026-2027 set two fees with different triggers (an issued day pass under chapter 5 of the LEZ regulation; a late registration under its arts. 3.4, § 2 and 6.3, § 2). Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b) asked for a split. Successors: lk-0d7638cf-46a8-4963-8bd3-efc28064f58a (art. 5 day-pass fee); lk-b43240ac-5d39-4fab-9abe-19606bedc483 (art. 6 late-registration fee).","successorIds":["lk-0d7638cf-46a8-4963-8bd3-efc28064f58a","lk-b43240ac-5d39-4fab-9abe-19606bedc483"]}}
```

## lk-8496503d-1101-4a38-9c7b-6dce029309aa

- inputSha256: `13f9e5a68661894618a476cdc57488b67cb0eee5df019885ee572f80add50dc4`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (cited), mvp-contractor-information-sheet/p-694bd42d193569c5c8132947 (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (context), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-dc7c9fee2e9b01a0c8fd64f6 (context), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (cited), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (context), mvp-technical-ministerial-decree-2022/p-6a406d1bd14a95be82359259 (context), mvp-technical-ministerial-decree-2022/p-9c60ca8940341fc657c1f8f0 (cited), mvp-technical-ministerial-decree-2022/p-a6a3a09ca4e7b7fb470e58d3 (context), mvp-technical-ministerial-decree-2022/p-5128848340b187c20b1d3ce3 (context), mvp-technical-ministerial-decree-2022/p-5e0b6d661ac71f55aced834b (cited), mvp-technical-ministerial-decree-2022/p-030ef521b0b7da8f4b2f681b (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8496503d-1101-4a38-9c7b-6dce029309aa","kind":"financial","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026, guidance, not law), windows and doors costs: only windows and doors of directly or indirectly heated spaces count; ventilation grilles count when built into the new windows, while grilles not built into them (for example in a roller-shutter box or outer wall) do not and their prices are shown separately on quotes and invoices; placing glazing and joinery in a veranda does not count; these lines concern eligible costs, not the ventilation proof, for which art. 5 of the ministerial decree of 28 June 2022 accepts an invoice for separately placed grilles","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"enkel ramen en deuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,\ngaragepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de\ntoegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"KOMT NIET IN AANMERKING"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"k) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0239bd4a3f5e7803c12a6240","versionId":"1539775","versionStart":"2026-03-01","quote":"4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-5e0b6d661ac71f55aced834b","versionId":"1451150","versionStart":"2022-07-01","quote":"De werkzaamheden vermeld in artikel 5.189, § 2, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 hebben geen betrekking op een veranda."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-5e0b6d661ac71f55aced834b","versionId":"1451150","versionStart":"2022-07-01","quote":"In dit artikel wordt verstaan onder veranda: een ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"3° renovatie van buitenschrijnwerk:"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;"}],"actor":{"text":"The window contractor drawing up quotes and invoices for a customer's Mijn VerbouwPremie or Mijn VerbouwLening application.","evidenceIds":["e2"]},"action":{"text":"According to the sheet, states separately on quotes and invoices the prices of roller shutters, insect screens, sun protection, decorative shutters, garage doors and ventilation grilles not built into the new windows.","evidenceIds":["e2"]},"conditions":[{"text":"According to the sheet, only windows and doors of directly or indirectly heated spaces count, and ventilation grilles count when they are built into the new windows. For glazing the binding ministerial decree of 25 February 2026 itself provides that only glazing in rooms that are directly or indirectly heated after it is placed qualifies (art. 6, 6°, j)); the archived binding texts read do not state this heated-space line for doors.","evidenceIds":["e1","e3","e13"]}],"exceptions":[{"text":"According to the sheet, not eligible: ventilation grilles not built into the new windows (for example placed in a roller-shutter box or outer wall).","evidenceIds":["e6","e4"]},{"text":"According to the sheet, not eligible: placing glazing and joinery in a veranda (a roof covering at least half transparent and added walls at least half glass, able to be fully closed off from the rest of the dwelling). This is also binding: art. 1 of the ministerial decree of 28 June 2022 (version from 1 July 2022, no end date archived) defines a veranda in the same terms and provides that the works of art. 5.189, § 2, first paragraph, 3° of the Besluit Vlaamse Codex Wonen van 2021 (renovation of exterior joinery) do not concern a veranda; for glazing the ministerial decree of 25 February 2026 also excludes glazing placed in verandas (art. 6, 6°, k); likewise art. 3, 6°, e)) and defines a veranda in the same terms (art. 1, 4°).","evidenceIds":["e6","e5","e10","e11","e12","e7","e8"]}],"limitations":["Source: the agency's 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0): agency guidance (INSTRUCTION), not law; whether it is still current on 24 December 2026 was not verified. Confirmed in binding text: the veranda exclusion of the exterior-joinery works of BVCW art. 5.189, § 2, 3° (2022 decree art. 1; for glazing also 2026 decree art. 6, 6°, k) and art. 3, 6°, e)) and the heated-space limitation for glazing (2026 decree art. 6, 6°, j)). The sheet's lines on ventilation grilles, the heated-space line for doors and the separate pricing on quotes and invoices were not found in the binding texts read and are not confirmed as law.","The sheet's exclusion of grilles not built into the new windows concerns which costs count. It does not limit the ventilation proof: art. 5, 1° of the ministerial decree of 28 June 2022 accepts an invoice mentioning the placing of separate grilles (held in lk-35558040-4906-4204-ab1b-54d38afa8eba).","LR5 improvement 2026-12-24: split from the compound record lk-e04b32e1-8d02-4850-b84f-c20135304f9a, which the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ce44ec33361bd16013b1e915) found to join separate premium categories; this record holds the sheet's cost-eligibility lines for windows and doors (grilles, veranda), with the binding veranda exclusion and definition of the 2026 decree and the difference from the ventilation proof. Quotations taken from the archived passages and re-read; the original keeps its text and history.","LR5 improvement 2026-12-25: after the blind Opus initial review claude-w25-rev-a (package lp-f11a91080f65ea055d6319dd, MAJOR AUTHORITY finding) and concurring minor findings, added art. 1 of the ministerial decree of 28 June 2022 (e10, e11) and the heading of category 3° of BVCW art. 5.189, § 2 (e12) as binding evidence that no exterior-joinery work in a veranda qualifies, added art. 6, 6°, j) of the 2026 decree (e13) for the heated-space limitation on glazing, and narrowed the first limitation to the sheet lines that remain unconfirmed. Quotations taken from the archived passages and re-read.","Research proposition only, not legal advice and not an executable rule; guidance is never stated as law here. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"evidenceIds":["e6","e9"],"type":"SPLIT_FROM","target":"lk-e04b32e1-8d02-4850-b84f-c20135304f9a","note":"Atomic successor: the guidance's cost-eligibility lines for windows and doors."}]}
```

## lk-b43240ac-5d39-4fab-9abe-19606bedc483

- inputSha256: `2d3022f8dc6568663c192b1cd59659eff7ef5ea4b7bdad02505ba3c51d4b66ee`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-08548d3c7884c36666f3d063 (cited), antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b43240ac-5d39-4fab-9abe-19606bedc483","kind":"financial","title":"Antwerp LEZ late registration fee 2026-2027 (price regulation art. 6): EUR 75 per registration, excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-08548d3c7884c36666f3d063","quote":"De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-"}],"actor":{"text":"The holder of the number plate, the driver of the vehicle concerned or, where applicable, the applicant for access to the low-emission zone; they are jointly and severally liable for the fee (art. 9).","evidenceIds":["e4"]},"action":{"text":"Pay the fee of EUR 75 per registration for a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the LEZ regulation, for all motor vehicles. The rate excludes VAT and follows the applicable VAT rules (art. 1).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The registration is a late registration as referred to in arts. 3.4, § 2 and 6.3, § 2 of the Antwerp LEZ regulation.","evidenceIds":["e5"]},{"text":"The fee is levied on the services provided to vehicles that, under the Flemish Government decree on low-emission zones, have no access to the Antwerp low-emission zone (art. 1).","evidenceIds":["e2"]}],"timing":[{"text":"The price regulation applies from 1 January 2026 for a period ending on 31 December 2027 (art. 1).","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 75 per late registration, excluding VAT.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not an administrative fine. When a late registration is possible, its deadline and its effect on an administrative fine are set in the LEZ regulation (arts. 3.2, § 2 and 6.2, § 2 in the archived copy antwerp-lez-regulation-2023-12-18), which this record does not state; whether that copy is the version in force in 2026-2027 was not verified.","Split on 25 December 2026 from lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31; this record states only the art. 6 late-registration fee. The day-pass fee of art. 5 is in lk-0d7638cf-46a8-4963-8bd3-efc28064f58a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31","evidenceIds":["e1"],"note":"Atomic successor: the art. 6 late-registration fee."}]}
```

## lk-c4294ced-f022-4061-a427-399d68f06bed

- inputSha256: `62dc98f67d61b11d8c19749ec2cd3f4f11aee109de07cf414bad4d6b1202cc68`
- dependencyDigests: `{"lk-7812c760-17a2-479d-919d-3921be09d27c": "43d0228c40b08419d4da69897e3f992be341c013d93d7047137ed6a779badde3"}`
- passages: flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (cited), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (cited), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (cited), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4294ced-f022-4061-a427-399d68f06bed","kind":"exception","title":"VEKA guidance pages on the residential and non-residential renovation obligation (not law): an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a buy-out between heirs is not an inheritance and is judged as another type of transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Bij een overdracht in volle eigendom, geldt de renovatieverplichting."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"als de ene erfgenaam de andere uitkoopt, spreken we niet meer van ‘erfenis’. Bekijk dan de andere types overdracht."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e7","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Echter, als er al een renovatieverplichting van toepassing was op het overgedragen residentieel gebouw, dan blijft die gelden."},{"id":"e8","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"De bovenstaande twee uitzonderingen zijn niet van toepassing bij overdracht in volle eigendom van niet-residentiële gebouwen of bij overdracht in volle eigendom tussen rechtspersonen."}],"actor":{"text":"Heirs and legatees of a residential or non-residential building or unit.","evidenceIds":["e1","e2","e4"]},"action":{"text":"According to the pages, an inheritance does not itself start a renovation obligation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The residential page adds that when one heir buys out another this is no longer an inheritance, that the other types of transfer must then be considered, and that a transfer in full ownership triggers the obligation. Such a buy-out is a sale of part of the full ownership: under Energiedecreet art. 11.2/2.1, § 1, fifth paragraph (version from 1 September 2026; held in lk-7812c760-17a2-479d-919d-3921be09d27c) no obligation arises when it takes place between natural persons who all already own the one residential building concerned and at least one of them has and keeps the main residence there. According to the residential page, an obligation that already applied to the building continues, and this exception does not apply to non-residential buildings.","evidenceIds":["e5","e3","e6","e7","e8"]}],"exceptions":[{"text":"Inheritance: not a transaction that triggers the obligation, according to the pages; the Energiebesluit articles do not name it among the triggering transactions.","evidenceIds":["e1","e2"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The passing of a running obligation to an heir or legatee (Energiedecreet art. 11.2/2.1, § 1, second paragraph, 1°, e4) is a separate statutory rule held in lk-2b4bb183-43c5-43ae-b09e-b1f41c41499b; it is not part of this record's guidance reading. The residential page still says '5-jarige looptijd' in this passage; the instruments now say six years.","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the pages' reading on inheritance. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the blind Opus initial review claude-w25-rev-a (package lp-f11a91080f65ea055d6319dd, MAJOR EXCEPTIONS finding) and concurring minor findings, qualified the heir buy-out condition with the statutory exception for transfers of part of the full ownership between existing co-owners of one residential building (e6, lk-7812c760) and the page's buy-out sentence (e5, e7, e8), and moved the statutory passing of a running obligation out of the title and action into a cross-reference to lk-2b4bb183. Quotations taken from the archived passages and re-read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e1"],"note":"Atomic successor: an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a run"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e2"],"note":"Atomic successor: an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a run"},{"type":"DEPENDS_ON","target":"lk-7812c760-17a2-479d-919d-3921be09d27c","evidenceIds":["e6"],"note":"The heir buy-out condition relies on the statutory exception for transfers of part of the full ownership between existing co-owners of one residential building."}]}
```

## lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5

- inputSha256: `3426fec3d45be6a5a0ece0c6c1b8bff5450d909030c3bce655bac67107a320d5`
- dependencyDigests: `{"lk-8a636701-8aee-4a95-962b-656af14e6cf8": "1ff6ab051b6eee200e91f31e5dfb9bd535c40f7993d991211cae54c36b4ee02a"}`
- passages: flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (cited), flemish-heritage-government-decree-2014/p-021d499dd05e11edb897b204 (cited), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (context), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5","kind":"financial","title":"Intrusive archaeological preliminary research premium conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-021d499dd05e11edb897b204","versionId":"1456024","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-ce46be4facd1c609f4b68412","quote":"Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"}],"actor":{"text":"Premium applicant for intrusive preliminary research within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Potential premium depends on compliant research and absence of specified final heritage infringement or offence findings in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The archaeology note or the note was notified for acknowledgement (aktename) on or after 1 January 2023. If it was notified before 1 January 2023, the premium application is handled under the rules that applied before that date (art. 87 of the Flemish Government decree of 2 September 2022); those earlier rules are not archived here and are UNKNOWN.","evidenceIds":["e5"]}],"exceptions":[{"text":"No premium is granted for an art. 5.4.1 project in the four cases of art. 11.10.1: a project commissioned by one of the listed public bodies; a project commissioned by a utility company or an operator of distribution grids, networks or infrastructure for public utilities; a project whose client belongs to the real estate sector; or a project with an agreement to transfer a house or apartment to be built or under construction with payments before completion. The cases are stated in full in lk-8a636701-8aee-4a95-962b-656af14e6cf8.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.10.3. (Codex version 1456024; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: the art. 87 transitional rule for notes notified before 1 January 2023 added as a condition, and the art. 11.10.1 exclusions added as an exception with a link to lk-8a636701-8aee-4a95-962b-656af14e6cf8 (reviews claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8a636701-8aee-4a95-962b-656af14e6cf8","evidenceIds":["e6"],"note":"Art. 11.10.1 excludes the premium for art. 5.4.1 projects in four cases; the target states them and the art. 87 transitional rule."}]}
```

## lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec

- inputSha256: `867990492caf7aaf3577333d12a85fd54de61de9a8a4ce9c0f53e3b2651eb44e`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","kind":"deadline","title":"Human remains premium incomplete application and decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld."}],"actor":{"text":"Agency and premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"Agency may request missing items within thirty days after submission, with completion deadline; missed deadline deemed refusal. Decide within ninety days starting day after receipt of complete application.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: split into lk-472c2d62-7207-4e5c-ad77-4c55ff919c13 (completeness request and deemed refusal) and lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074 (90-day decision term) because it combined two separately amendable rules of art. 11.11.8."],"lifecycle":{"state":"SPLIT","reason":"Art. 11.11.8 of the Flemish heritage government decree holds two separately amendable rules with different triggers: the completeness request and deemed refusal (first paragraph) and the 90-day decision term (second paragraph). Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b) asked for a split. Successors: lk-472c2d62-7207-4e5c-ad77-4c55ff919c13 (first paragraph); lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074 (decision term).","successorIds":["lk-472c2d62-7207-4e5c-ad77-4c55ff919c13","lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074"]}}
```

## lk-fa70c132-f965-450c-bece-cb8492f22bad

- inputSha256: `b11c3ae899ad4f01b33cbfbbc46f39fc9dd61fdf8987641b47436bb0b6318369`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (cited), flemish-heritage-government-decree-2014/p-b7723abab06467df0af05d09 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa70c132-f965-450c-bece-cb8492f22bad","kind":"obligation","title":"Protected sites: authorisation for significant relief or landscape alterations","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"de aanmerkelijke reliëfwijziging van de bodem;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bbfab584d3e0c34ec645c751","versionId":"1255261","versionStart":"2015-01-01","quote":"kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;\n3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:\n1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;\n2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;\n3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"}],"actor":{"text":"Persons who intend to carry out the listed acts on or in protected monuments, protected cultural-historical landscapes or protected archaeological sites","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not start a significant change of the relief of the soil, or any act that substantially changes the landscape characteristics, without authorisation from the agency or, as provided in art. 6.4.4, § 1, first paragraph, of the Heritage Decree of 12 July 2013, from the recognised heritage municipality.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The protection decision (provisional or definitive) of the protected good does not contain its own list of acts that need authorisation. If it does, subsections 2 to 7 of the chapter, among them art. 6.2.3, do not apply to that good (art. 6.2.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Cultivated crops, among others for agriculture, and garden planting are excluded from the second category (art. 6.2.3, 2°).","evidenceIds":["e3"]},{"text":"No authorisation is required for acts that are expressly exempted from authorisation in a list belonging to a management plan approved under art. 8.1.1 of the Heritage Decree (art. 6.2.2, first sentence).","evidenceIds":["e6"]},{"text":"No authorisation is required to take appropriate consolidation and safety measures immediately in an emergency (art. 6.1.3, first paragraph).","evidenceIds":["e7"]},{"text":"No authorisation is required for acts imposed in a warning (art. 10, § 2 of the Framework Decree on Flemish Enforcement of 14 July 2023) or in a formal notice (aanmaning, art. 49 of that decree), if all conditions of art. 6.1.3 are met: it was given by an authority that art. 6.1.3 names; the acts are carried out under the conditions and within the terms it sets; and it has not been withdrawn and its subject does not conflict with public remedial measures or security measures.","evidenceIds":["e8","e9"]},{"text":"No authorisation is required for regular maintenance of protected goods (art. 6.1.4). Regular maintenance is defined in art. 2, 24° as preventive and periodic maintenance that implies no replacement or change of material or execution technique and has no negative impact on the heritage value and no impact on the soil (see lk-381c19f8-e092-4d90-8f78-8058529949c4).","evidenceIds":["e10","e11"]}],"limitations":["Unreviewed research from archived Art. 6.2.3; version 1255261 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-d1b31cc021c7a4bff55d78f63c97e83c. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Protection decisions and approved management plans of individual protected goods are not archived; whether a given decision has its own list of acts that need authorisation (art. 6.2.1) or a plan exempts an act (art. 6.2.2) is UNKNOWN here.","LR5 improvement 2026-12-25: the art. 6.2.1 scope rule added as a condition, the exemptions of arts. 6.2.2, 6.1.3 and 6.1.4 added as exceptions, and the authorising body (agency or recognised heritage municipality) named (reviews claude-w25-rev-a and claude-w25-rev-b, package lp-e5c269652853e73804760f7b)."]}
```

## lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074

- inputSha256: `883e8618c3332ffe570d1be2572fc25058a4ab0635342c6441d5f5f3b0a06c88`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074","kind":"deadline","title":"Premium for archaeological research of human inhumation remains (Government decree art. 11.11.8, second paragraph): the agency decides within 90 days of receiving the complete application","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."}],"actor":{"text":"The agency that decides on the application for the premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"action":{"text":"Decide on the application within 90 days, starting on the day after the day the complete application was received, and inform the applicant of the decision in writing. If the application is approved, the premium is committed, a copy of the decision is sent to the applicant in writing and the agency pays the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The complete application has been received.","evidenceIds":["e1"]}],"timing":[{"text":"Within 90 days, starting on the day after the day the complete application was received.","evidenceIds":["e1"]}],"quantities":[{"text":"90 days for the decision.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say what follows if the agency does not decide within 90 days; that consequence is not stated here.","Split on 25 December 2026 from lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec; this record states only the decision term and the approval steps of art. 11.11.8. The completeness request and deemed refusal of the first paragraph are in lk-472c2d62-7207-4e5c-ad77-4c55ff919c13.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","evidenceIds":["e1"],"note":"Atomic successor: the 90-day decision term of art. 11.11.8, second paragraph."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-08548d3c7884c36666f3d063 (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 6 – Tarief laattijdige registratie
De retributie voor de laattijdige registratie, zoals bedoeld in artikel 3.4, §2 en 6.3, §2 van het LEZ-
reglement, bedraagt voor alle motorvoertuigen 75 euro per registratie.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (context by lk-0d7638cf-46a8-4963-8bd3-efc28064f58a, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-7b7799ee-2bc4-4dc8-8dfa-cf8ba885ab31, lk-b43240ac-5d39-4fab-9abe-19606bedc483)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde
muuroppervlakte
- nieuw geplaatste isolatie langs binnen- of buitenkant: geïsoleerde oppervlakte, merk, type en Rd-waarde
Vloer
KOMT IN AANMERKING
isolatiewerken
- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een
verwarmde ruimte, met Rd ≥ 2 m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- fundering en behandeling stabiliteitsproblemen
- afbraak en opbouw van draagvloer op gelijkvloers
- aanbrengen van dekvloer (chape) op gelijkvloers
- asbestverwijdering
- wapening
KOMT NIET IN AANMERKING
- renovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5
- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)
- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)
- ondervloer (bv. bij laminaat)
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-contractor-information-sheet p-694bd42d193569c5c8132947 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### mvp-technical-ministerial-decree-2026 p-dc7c9fee2e9b01a0c8fd64f6 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de Bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20;
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- de Vlaamse Codex Wonen van 2021, artikel 5.75, eerste lid, en artikel 5.75/1, §1;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1/1, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 19 december 2025, artikel 6.4.1/2, §2, ingevoegd bij het besluit van de Vlaamse Regering van 3 mei 2025 en gewijzigd bij de besluiten van de Vlaamse Regering van 3 mei 2024 en 19 december 2025 en artikel 6/4.1/1/4, §2, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023;
- het Besluit Vlaamse Codex Wonen van 2021, artikel 5.189, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 19 december 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°, gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 januari 2026.
- Er is een verzoek om spoedbehandeling ingediend, gemotiveerd door de omstandigheid dat de wijzigingen die worden aangebracht aan de regelgeving van de Mijn VerbouwPremie door het besluit van de Vlaamse Regering van 19 december 2025 van toepassing zijn op aanvragen vanaf 1 maart 2026. Dit ontwerp van ministerieel besluit past de nadere regels en technische vereisten uit het ministerieel besluit van 26 juni 2025 aan aan de gewijzigde situatie vanaf 1 maart 2026. Bijgevolg moet dit ministerieel besluit in werking treden op 1 maart 2026 en voorafgaand gepubliceerd worden. Dit is niet meer mogelijk indien het advies binnen de bij artikel 84, §1, eerste lid, 2°, van de gecoördineerde wetten voorgeschreven termijn wordt verstrekt. De Raad van State heeft advies 78.874/1 gegeven op 12 februari 2026, met toepassing van artikel 84, §1, eerste lid, 3°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2022 p-6a406d1bd14a95be82359259 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
...
```

### mvp-technical-ministerial-decree-2022 p-9c60ca8940341fc657c1f8f0 (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
De aanvrager toont aan dat voldaan is aan één van de eisen vermeld in artikel 5.189, §2, vierde lid van het Besluit Vlaamse Codex Wonen, door bij de aanvraag , vermeld in artikel 5.190, §1, eerste lid, van hetzelfde besluit, één van de volgende bewijsstukken te voegen:
1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° een energieprestatiecertificaat residentiële gebouwen, dat dateert vanaf 2 januari 2024 en van na de uitgevoerde werken, dat aantoont dat voldaan is aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
```

### mvp-technical-ministerial-decree-2022 p-a6a3a09ca4e7b7fb470e58d3 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 6°, a), van het Besluit Vlaamse Codex Wonen van 2021, voegt de aanvrager bij de aanvraag, vermeld in artikel 5.190, § 1 eerste lid van hetzelfde besluit, het attest van een erkend keuringsorgaan dat de conformiteit van de installatie met het Algemeen Reglement op de Electrische Installaties aantoont.
```

### mvp-technical-ministerial-decree-2022 p-5128848340b187c20b1d3ce3 (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
-de Vlaamse Codex Wonen van 2021, artikel 5.72, § 1;
- het besluit Vlaamse Codex Wonen van 2021, artikel 5.189, § 2, derde lid en artikel 5.191, § 5, zoals vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- de Inspectie van Financiën heeft zijn advies gegeven op 20 maart 2022;
- de Raad van State heeft advies 71.366/3 gegeven op 9 mei 2022, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN FINANCIEN EN BEGROTING, WONEN EN ONROEREND ERFGOED BESLUIT:
```

### mvp-technical-ministerial-decree-2022 p-5e0b6d661ac71f55aced834b (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
In dit artikel wordt verstaan onder veranda: een ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
De werkzaamheden vermeld in artikel 5.189, § 2, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 hebben geen betrekking op een veranda.
```

### mvp-technical-ministerial-decree-2022 p-030ef521b0b7da8f4b2f681b (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
De werkzaamheden vermeld in artikel 5.189, § 2, eerste lid, 1°, 4° en 5°, van het Besluit Vlaamse Codex Wonen van 2021, hebben geen betrekking op de afwerking van de vloeren, de muren en de plafonds.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (context by lk-8496503d-1101-4a38-9c7b-6dce029309aa)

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

### flemish-residential-renovation-obligation p-f7f1919a72f37e78fd552c6f (cited by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
In een beperkt aantal gevallen van overdracht van volle eigendom van een residentieel gebouw tussen natuurlijke personen is de renovatieverplichting niet van toepassing:
als in het kader van echtscheiding of de beëindiging van een (al dan niet wettelijke) samenwoning er een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen al eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen renovatieverplichting.
in geval van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom, tussen natuurlijke personen die allen al eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, is er geen renovatieverplichting.
Echter, als er al een renovatieverplichting van toepassing was op het overgedragen residentieel gebouw, dan blijft die gelden.
De bovenstaande twee uitzonderingen zijn niet van toepassing bij overdracht in volle eigendom van niet-residentiële gebouwen of bij overdracht in volle eigendom tussen rechtspersonen. Daarvoor geldt de renovatieverplichting wél.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
```

### flemish-residential-renovation-obligation p-dd45628cdc4da693260935df (cited by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel:
een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 5-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
als de ene erfgenaam de andere uitkoopt, spreken we niet meer van ‘erfenis’. Bekijk dan de andere types overdracht. Bij een overdracht in volle eigendom, geldt de renovatieverplichting.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
verplichting
geldt niet Bij akten met een declaratieve werking geldt de renovatieverplichting niet
Verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop, uit onverdeeldheid treden of ander type. Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (cited by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-residential-renovation-obligation p-5bada4b7a72658ea28c8fb03 (context by lk-c4294ced-f022-4061-a427-399d68f06bed)

```text
Type overdracht
Renovatie-
verplichting? Toelichting
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop,… Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom bij
echtscheiding, beëindiging
van samenwoning of
uit onverdeeldheid treden Renovatie-
verplichting
geldt niet
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-021d499dd05e11edb897b204 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :
1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3da58d345204887cdccd5510 (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 86. ( 01/01/2023 - ... )
Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (cited by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-government-decree-2014 p-cb052cbe03d786e48850146d (context by lk-f1ac6079-096c-428b-a6e0-4f09f3a36ef5)

```text
Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet.
Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:
1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b7723abab06467df0af05d09 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De volgende handelingen aan of in beschermde archeologische sites kunnen niet worden aangevat zonder de toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° graafwerken in functie van het bouwen, verbouwen of heropbouwen van constructies;
2° het plaatsen van ondergrondse leidingen;
3° het aanleggen of wijzigen van wegen en paden;
4° het aanplanten, vellen, rooien en ontstronken van bomen;
5° het plaggen en het afvoeren van de plaggen;
6° het scheuren van grasland;
7° het eerste diepploegen van akkerland.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
...
```

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;
3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;
3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
```

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-108654efafecca40f6170072 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-7b4cc0b156fd1fcdc9231c0c (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermd werkend industrieel erfgoed zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° de nodige maatregelen te nemen om de werking als werktuig te verzekeren;
2° de windvang voor windmolens en de watertoevoer van watermolens te vrijwaren;
3° het regelmatig in werking te stellen volgens de regels van de kunst. Met de werking wordt bedoeld het functioneren van het totale productieproces waar dat mogelijk is.
In het eerste lid wordt verstaan onder als monument beschermd werkend industrieel erfgoed: een beschermd monument waar een (semi-)industriële activiteit of een productieproces wordt uitgevoerd, of actieve machines of toestellen die mee beschermd zijn met een monument, een stads- of dorpsgezicht of een cultuurhistorisch landschap.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-fa70c132-f965-450c-bece-cb8492f22bad)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

