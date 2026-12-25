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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at a96b335ee1285e5d052a61a11f638d280db6aaae"
 }
]
```

## lk-248bae32-d392-497a-93cd-dc58f5b93b01

- inputSha256: `3da17213016af6d9de71d21ef17432e9818eca6f87bd048b72b236b07c7d158f`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-248bae32-d392-497a-93cd-dc58f5b93b01","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), floors, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 5° and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 4°: new floor insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space counts with Rd ≥ 2 m²K/W; related floor works count only with sufficient new insulation; works on intermediate floors do not count; an extra layer below Rd 2 does not count for MVP but does for MVL","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een\nverwarmde ruimte, met Rd ≥ 2 m²K/W"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;"}],"actor":{"text":"The contractor placing floor insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1"]},"action":{"text":"For the work to count, places new floor insulation on solid ground or new insulation on the ceiling of a basement or ventilated space under a heated space, with a new layer of Rd at least 2 m²K/W.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"Related floor works (for example foundations, load-bearing ground floor, screed) count only if sufficient new insulation is placed (sheet).","evidenceIds":["e2"]},{"text":"The sheet strongly recommends (it does not require) stating on the quote or invoice the brand and type, lambda value, Rd value and insulated area of the insulation material.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not eligible according to the sheet, among others: works on intermediate floors (interior renovation) and finishing with floor covering.","evidenceIds":["e4","e5"]},{"text":"An (additional) insulation layer with Rd below 2 m²K/W: footnote 5 says it does not qualify for MVP but does qualify for MVL.","evidenceIds":["e3","e91"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W for the new floor or basement-ceiling layer.","evidenceIds":["e1","e8"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). The legal basis and conditions of Mijn VerbouwLening were not read; the sheet's MVL statements stay guidance. For MVP from 1 March 2026 see lk-2f7d19ec-98d9-4cc0-9455-af9b5e86eea3.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency, not a stated requirement.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the floor category. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: floor and basement-ceiling insulation"}]}
```

## lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c

- inputSha256: `bc66474fe1dcb66421888fee193935d67ac182b1068f942946aeedb12679bb5d`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (context), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (context), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), roof or attic floor, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 1° and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 1°: new roof or attic-floor insulation of (in)directly heated spaces counts with Rd ≥ 4.5 m²K/W; roof windows and domes need Ug ≤ 1.0 W/m²K for an MVP application only; related roof works count only with sufficient new insulation; an extra layer below Rd 4.5 does not count for MVP but does for MVL","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"dakrenovatie zonder plaatsing voldoende nieuwe isolatie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"overzetdak over asbesthoudende dakbedekking"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"afwerking binnenkant van dak (bv. gipsplaten)"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde\n- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde"},{"id":"e90","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"3\nEnkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°"},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;"}],"actor":{"text":"The contractor placing roof or attic-floor insulation and related roof works for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e2"]},"action":{"text":"For the work to count, places new roof or attic-floor insulation over (in)directly heated spaces with a thermal resistance Rd of at least 4.5 m²K/W, the binding minimum for the newly placed layer.","evidenceIds":["e1","e11","e13"]},"conditions":[{"text":"Roof windows and domes: the sheet requires Ug ≤ 1.0 W/m²K and marks this with footnote 3, 'only required for an MVP application, not for an MVL application'; for MVP the Besluit Vlaamse Codex Wonen lists roof domes with glass of Ug at most 1.0 W/m²K.","evidenceIds":["e3","e90","e14"]},{"text":"Related roof renovation works count only if sufficient new insulation is placed (sheet); for MVP the binding related-works rule is art. 5.189, § 3 (lk-b7e51807-37d5-4cee-aa1a-cb377db4cd8a).","evidenceIds":["e2"]},{"text":"The art. 6.4.1/1 premium rows quoted cover applications filed up to 28 February 2026.","evidenceIds":["e12"]},{"text":"The sheet strongly recommends (it does not require) stating on the quote or invoice the area, brand and type, lambda value and Rd value of the new insulation and the area and Ug value of the glass of roof windows and domes.","evidenceIds":["e8"]}],"exceptions":[{"text":"Not eligible according to the sheet: roof renovation without sufficient new insulation; interior finishing of the roof; an overlay roof over asbestos-containing roofing.","evidenceIds":["e4","e6","e7"]},{"text":"An (additional) insulation layer with Rd below 4.5 m²K/W: footnote 5 says it does not qualify for MVP but does qualify for MVL.","evidenceIds":["e5","e91"]}],"quantities":[{"text":"Rd ≥ 4.5 m²K/W for the new roof or attic-floor layer; Ug ≤ 1.0 W/m²K for roof windows and domes (MVP only).","evidenceIds":["e1","e11","e3","e90"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). The legal basis and conditions of Mijn VerbouwLening were not read; the sheet's MVL statements stay guidance. Details of the Rd calculation for MVP from 1 March 2026: lk-6f77973c-2efe-4c90-be0d-a0bf3676c999.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency, not a stated requirement.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the roof and attic-floor category. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: roof and attic-floor insulation"}]}
```

## lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721

- inputSha256: `706f1500422de5f4fa52a60e8f89cbc280c7149e3b4137b1ebeb853453cb617c`
- dependencyDigests: `{}`
- passages: flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context), flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (cited), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (cited), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721","kind":"definition","title":"Circular OMG/VEKA 2022/1, point 3.1, and the VEKA guidance pages (not law): creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transferring such a right to a third party, fall within the renovation obligation; merely extending an existing right between the same parties does not","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e2","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e3","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e4","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht"}],"actor":{"text":"Parties creating, transferring or extending a building right or long lease on a residential or non-residential building or unit, as the circular describes them.","evidenceIds":["e1","e2","e3"]},"action":{"text":"According to the circular, treat a new building right or long lease between different parties and the transfer of such a right to a third party as within the scope, and a mere extension between the same parties as outside it.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The binding texts name 'het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht' (Energiebesluit arts. 9.3.4 and 9.3.1, § 1, versions from 1 September 2026); the circular reads an extension as not being a creation.","evidenceIds":["e7","e8","e3"]},{"text":"The circular has effect from 1 January 2023.","evidenceIds":["e4"]}],"exceptions":[{"text":"A mere extension of an existing building right or long lease between the same parties: outside the scope according to the circular and both pages.","evidenceIds":["e3","e5","e6"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The circular gives as its reason that an extension cannot be regarded as the creation of a right; the instruments read do not address extensions. Creating or transferring a building right or long lease on the roof is exempt by Energiebesluit art. 9.3.5 (residential, lk-adc709ec-f8de-4d08-825a-a480efe9a538) and art. 9.3.2 (non-residential, held in lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4).","The circular speaks of five years; the instruments now say six years (decision of 12 December 2025, arts. 74 and 76).","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the circular's reading of the building-right and long-lease transactions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e5"],"note":"Atomic successor: creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transf"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e6"],"note":"Atomic successor: creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transf"}]}
```

## lk-539db5fe-9237-4af6-801a-3a2a7a12eecc

- inputSha256: `eb8d80d384bb36b3c354a58c2ea6bbf866c518620cb8e60efbb2ab0a258a4be8`
- dependencyDigests: `{"lk-35558040-4906-4204-ab1b-54d38afa8eba": "1482d14423a1418ecf67cac8fa5b3ffa3fb6ed84baca112d9d454950db4a3c57"}`
- passages: mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (cited), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (context), mvp-technical-ministerial-decree-2022/p-6a406d1bd14a95be82359259 (context), mvp-technical-ministerial-decree-2022/p-9c60ca8940341fc657c1f8f0 (cited), mvp-technical-ministerial-decree-2022/p-a6a3a09ca4e7b7fb470e58d3 (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-539db5fe-9237-4af6-801a-3a2a7a12eecc","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026, guidance, not law), ventilation proof where windows in dry rooms are replaced in works without a planning permit: for the premium, an invoice (and possibly a quote) showing that new windows with ventilation grilles were placed, or else proof of a ventilation system (invoice, measurement report, or EPB declaration number with a photo of the EPB cover page) or an EPC showing sufficient ventilation; for the loan, a sign of intent such as grilles in the window quote or a separate quote for the ventilation system; the binding proof for the premium is art. 5 of the ministerial decree of 28 June 2022 (an invoice for a ventilation system or for separate grilles showing that the annex IX air-supply requirements are met for the rooms concerned, or a residential EPC dated from 2 January 2024 and after the works), which lists neither a measurement report nor an EPB declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt."},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-dac76564cedcc262e0f06524","quote":"ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem."},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-dac76564cedcc262e0f06524","quote":"Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de\nverantwoordelijkheid van de aanvrager."},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"De aanvrager toont aan dat voldaan is aan één van de eisen vermeld in artikel 5.189, §2, vierde lid van het Besluit Vlaamse Codex Wonen, door bij de aanvraag , vermeld in artikel 5.190, §1, eerste lid, van hetzelfde besluit, één van de volgende bewijsstukken te voegen:"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"2° een energieprestatiecertificaat residentiële gebouwen, dat dateert vanaf 2 januari 2024 en van na de uitgevoerde werken, dat aantoont dat voldaan is aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:"}],"actor":{"text":"The premium or loan applicant, whom the contractor can support with invoices and quotes.","evidenceIds":["e2","e3"]},"action":{"text":"According to the sheet, proves the ventilation requirement for the premium with an invoice (and possibly a quote) showing that new windows with ventilation grilles were placed or, if no such windows are placed, with proof of a ventilation system (invoice, measurement report, or EPB declaration number with a photo of the EPB cover page) or an EPC showing sufficient ventilation.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The sheet gives these routes for works not requiring a planning permit in which windows in dry rooms are replaced; the binding fourth paragraph of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021 concerns 3°, a) and b) works without a permit or notification duty placed in a living room, bedroom, study, playroom or similar room.","evidenceIds":["e1","e11"]},{"text":"Binding proof for the premium (art. 5 of the ministerial decree of 28 June 2022, version from 1 July 2025): with the application of art. 5.190, § 1, first paragraph, either an invoice mentioning the placing of a ventilation system or of separate grilles showing that the air-supply requirements of annex IX of the Energiebesluit are met for the living rooms, bedrooms, studies, playrooms or similar rooms where the joinery is placed, or a residential energy performance certificate dated from 2 January 2024 and after the works showing the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018.","evidenceIds":["e8","e9","e10"]},{"text":"Where the sheet differs, the decree leads: art. 5 also accepts an invoice for separately placed grilles, requires the invoice to show that the annex IX requirements are met and the certificate to date from 2 January 2024 and after the works, and lists neither a measurement report nor an EPB declaration number with a photo of its cover page.","evidenceIds":["e9","e10","e3","e4"]},{"text":"For the renovation loan the sheet asks only for a sign of intent: ventilation grilles included in the window quote or a separate quote for the ventilation system. Art. 5 of the 2022 decree concerns the premium application; the binding proof rule for the loan was not read.","evidenceIds":["e5","e6","e8"]},{"text":"According to the sheet, proof that existing (kept) ventilation grilles meet the minimum requirements is also the applicant's responsibility.","evidenceIds":["e7"]}],"limitations":["Source: the agency's 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0): agency guidance (INSTRUCTION), not law; whether it is still current on 24 December 2026 was not verified. Binding text: ministerial decree of 28 June 2022 (mvp-technical-ministerial-decree-2022), art. 5 in the Codex version from 1 July 2025 with no end date, as archived; the Belgian Official Gazette text and any later amendment were not verified.","The binding proof rule is held in lk-35558040-4906-4204-ab1b-54d38afa8eba (DEPENDS_ON) and the ventilation requirement itself in lk-e402136b-c00f-49e4-83a6-37285d059bd8; the guidance's glazing-only fallback is discussed in lk-49859f35-9d34-49b2-938e-2713be68ba41.","The sheet's 'droge ruimtes' (dry rooms) is not a term of the binding paragraph, which names the rooms; whether the two coincide was not established.","LR5 improvement 2026-12-24: split from the compound record lk-e04b32e1-8d02-4850-b84f-c20135304f9a, which the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ce44ec33361bd16013b1e915) found to join separate premium categories; this record holds the sheet's ventilation proof routes for the premium and the loan, now compared with the binding proof list of art. 5 of the ministerial decree of 28 June 2022. Quotations taken from the archived passages and re-read; the original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; guidance is never stated as law here. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"evidenceIds":["e1"],"type":"SPLIT_FROM","target":"lk-e04b32e1-8d02-4850-b84f-c20135304f9a","note":"Atomic successor: the guidance's ventilation proof routes."},{"evidenceIds":["e8","e9","e10"],"type":"DEPENDS_ON","target":"lk-35558040-4906-4204-ab1b-54d38afa8eba","note":"The binding proof list of art. 5 of the ministerial decree of 28 June 2022 is held in the target."}]}
```

## lk-8496503d-1101-4a38-9c7b-6dce029309aa

- inputSha256: `a3ba276d1e548a333c5902919f26b4d9eaea1e8b778d527a7478342b9eca454f`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (cited), mvp-contractor-information-sheet/p-694bd42d193569c5c8132947 (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (context), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-dc7c9fee2e9b01a0c8fd64f6 (context), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (cited), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (context), mvp-technical-ministerial-decree-2022/p-6a406d1bd14a95be82359259 (context), mvp-technical-ministerial-decree-2022/p-9c60ca8940341fc657c1f8f0 (cited), mvp-technical-ministerial-decree-2022/p-a6a3a09ca4e7b7fb470e58d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8496503d-1101-4a38-9c7b-6dce029309aa","kind":"financial","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026, guidance, not law), windows and doors costs: only windows and doors of directly or indirectly heated spaces count; ventilation grilles count when built into the new windows, while grilles not built into them (for example in a roller-shutter box or outer wall) do not and their prices are shown separately on quotes and invoices; placing glazing and joinery in a veranda does not count; these lines concern eligible costs, not the ventilation proof, for which art. 5 of the ministerial decree of 28 June 2022 accepts an invoice for separately placed grilles","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"enkel ramen en deuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,\ngaragepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de\ntoegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"KOMT NIET IN AANMERKING"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"k) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0239bd4a3f5e7803c12a6240","versionId":"1539775","versionStart":"2026-03-01","quote":"4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;"}],"actor":{"text":"The window contractor drawing up quotes and invoices for a customer's Mijn VerbouwPremie or Mijn VerbouwLening application.","evidenceIds":["e2"]},"action":{"text":"According to the sheet, states separately on quotes and invoices the prices of roller shutters, insect screens, sun protection, decorative shutters, garage doors and ventilation grilles not built into the new windows.","evidenceIds":["e2"]},"conditions":[{"text":"According to the sheet, only windows and doors of directly or indirectly heated spaces count, and ventilation grilles count when they are built into the new windows.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"According to the sheet, not eligible: ventilation grilles not built into the new windows (for example placed in a roller-shutter box or outer wall).","evidenceIds":["e6","e4"]},{"text":"According to the sheet, not eligible: placing glazing and joinery in a veranda (a roof covering at least half transparent and added walls at least half glass, able to be fully closed off from the rest of the dwelling). For glazing the binding ministerial decree of 25 February 2026 itself excludes glazing placed in verandas (art. 6, 6°, k); likewise art. 3, 6°, e)) and defines a veranda in the same terms (art. 1, 4°).","evidenceIds":["e6","e5","e7","e8"]}],"limitations":["Source: the agency's 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0): agency guidance (INSTRUCTION), not law; whether it is still current on 24 December 2026 was not verified. The binding rules on which costs count for windows and doors were not read, so the sheet's cost lines are not confirmed as law, except the veranda exclusion for glazing in the 2026 decree.","The sheet's exclusion of grilles not built into the new windows concerns which costs count. It does not limit the ventilation proof: art. 5, 1° of the ministerial decree of 28 June 2022 accepts an invoice mentioning the placing of separate grilles (held in lk-35558040-4906-4204-ab1b-54d38afa8eba).","LR5 improvement 2026-12-24: split from the compound record lk-e04b32e1-8d02-4850-b84f-c20135304f9a, which the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ce44ec33361bd16013b1e915) found to join separate premium categories; this record holds the sheet's cost-eligibility lines for windows and doors (grilles, veranda), with the binding veranda exclusion and definition of the 2026 decree and the difference from the ventilation proof. Quotations taken from the archived passages and re-read; the original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; guidance is never stated as law here. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"evidenceIds":["e6","e9"],"type":"SPLIT_FROM","target":"lk-e04b32e1-8d02-4850-b84f-c20135304f9a","note":"Atomic successor: the guidance's cost-eligibility lines for windows and doors."}]}
```

## lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65

- inputSha256: `f9f44e9d55f046752f72882c20653ba6325c8bd5ec32f3aa4c5763a72edb3bd7`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-21339a0f505b75968765ccb6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-98d317152e7839fe62291aa9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6f5ed7b4cbfc92756f8c29b4 (context), flemish-energy-decree-2010/p-ed8d4c715800e41c9c370ed8 (context), flemish-energy-decree-2010/p-b5346c4a2ca5b12fada143bb (cited), flemish-energy-decree-2010/p-1f77c33cd819a729c5efa8d8 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 33 (in force from 1 July 2022): reinstated Energiebesluit art. 12.3.8, by which, in derogation from art. 6.4.1/6, § 5, premiums applied for before 1 January 2023 could be paid for invoices dated in the 27 months before the application date; the archived Energiebesluit shows art. 12.3.8 without text from 1 July 2025 (historical rule)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-98d317152e7839fe62291aa9","quote":"Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:\n\"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-b5346c4a2ca5b12fada143bb","versionId":"1527413","versionStart":"2025-07-01","quote":"..."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the energy premiums referred to in Energiebesluit art. 6.4.1/6, § 5 who applied before 1 January 2023.","evidenceIds":["e1"]},"action":{"text":"Art. 33 allowed premiums applied for before 1 January 2023 to be paid for invoices dated in the 27 months before the application date, by derogation from art. 6.4.1/6, § 5.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 33 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]},{"text":"The archived Energiebesluit shows art. 12.3.8 without text ('...') in its version from 1 July 2025.","evidenceIds":["e2"]}],"timing":[{"text":"Applications before 1 January 2023: invoices of the 27 preceding months.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The act that removed the text of art. 12.3.8 from 1 July 2025 was not identified; the Codex text valid on 7 January 2027 also shows the article without text. The rule concerned only applications filed before 1 January 2023.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the transitional 27-month window of art. 12.3.8 reinstated by art. 33, now historical. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 33 (Energiebesluit art. 12.3.8, without text from 1 July 2025)"}]}
```

## lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37

- inputSha256: `d304e47d18e70ca113207595687391216e45928312c1cb6ebce76c792ae89c42`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (context), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cefacaada930cd3bad7bd654 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-decree-2010-codex-2027-01-07/p-a5c980329a70519675c352cb (context), flemish-energy-decree-2010-codex-2027-01-07/p-09d24244780d49baf595ce7c (cited), flemish-energy-decree-2010-codex-2027-01-07/p-8cf9410b2980835166b6f08a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37","kind":"financial","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 5): application only after the final invoice (until 31 December 2026 for the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1; from 1 January 2027 for those of arts. 6.4.1/1 to 6.4.1/5/1), invoices of the last 24 months, at least 1000 euro excluding VAT per category, neither one premium nor the sum of the premiums paid above the invoice amount excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-cb907779d5159db7e3920032","quote":"wordt de zinsnede \"6.4.1/5/2, § 1,\" vervangen door de zinsnede \"6.4.1/5/1,\"."},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e11","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-09d24244780d49baf595ce7c","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Applies for the premiums only after the final invoice for the works has been drawn up. Until 31 December 2026 this covers the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1; from 1 January 2027 it covers those of arts. 6.4.1/1 to 6.4.1/5/1.","evidenceIds":["e1","e8","e9","e11"]},"timing":[{"text":"Premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 are paid only for invoices dated in the 24 months before the application date.","evidenceIds":["e2"]},{"text":"A ventilation system under art. 6.4.1/1/3, first paragraph, can be notified only for invoices dated in the 24 months before the date of the notification.","evidenceIds":["e5"]},{"text":"§ 5 applies from 1 July 2022: art. 23 of the decree of 4 February 2022, which replaces art. 6.4.1/6, is not among the articles that art. 50 excepts from that date.","evidenceIds":["e6","e7"]},{"text":"From 1 January 2027 art. 18 of the decree of 29 May 2026 changes only the list of premiums in the final-invoice rule. For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, art. 6.4.1/6 as in force on 31 December 2026 keeps applying.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Neither one premium nor the sum of the premiums paid under arts. 6.4.1/1, 6.4.1/1/1 to 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 and 6.4.1/9 can be higher than the total invoice amount excluding VAT for the eligible investment costs.","evidenceIds":["e3"]},{"text":"The eligible investment is at least EUR 1,000 excluding VAT per category of works of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Comparison of the archived texts: § 5 as replaced in 2022 is word for word the same as in the Energy Decision version from 1 July 2025 to 31 December 2026 (p-2a1acc49ff737f3dd350cc60). The version from 1 January 2027 differs only in the first sentence (p-340f1787b5a6bce02506ad24). The versions between 2022 and 2025 are not archived; the amending decrees that could be read in the Codex Vlaanderen on 24 December 2026 do not change § 5.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","Two related rules are not recorded here. § 5/1 let the premium of art. 6.4.1/1/6 be requested on an invoice for material the investor bought and placed, for invoices dated 1 July 2022 to 30 June 2024 and up to 24 months after the invoice date, so not after 30 June 2026 (lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381). § 7: invoices, or parts of them, already used for a premium of the same subsection or a housing code allowance on an application filed before 1 July 2025 do not count for a similar premium (lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1; from 1 January 2027 lk-ffd6353d-e799-4525-a826-e03746455450).","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the rules on invoices and amounts.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","This record sets rules on invoices and amounts only; it does not say that a premium can still be applied for. Several of these premiums are closed to new applications (lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the rules on invoices and amounts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e6","e7","e1"],"note":"Art. 50 of the decree of 4 February 2022: its art. 23, which replaces art. 6.4.1/6 of the Energy Decision, is in force from 1 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rules of § 5 continue after 31 December 2026; only the list of premiums in the final-invoice rule changes on 1 January 2027 (art. 18 of the decree of 29 May 2026), and the record states both lists. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4294ced-f022-4061-a427-399d68f06bed

- inputSha256: `0aae9c9d83e3e40e484071506cdaded633c94ee27dd669f21d6f85f55beb79d5`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (context), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (cited), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (cited), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4294ced-f022-4061-a427-399d68f06bed","kind":"exception","title":"VEKA guidance pages on the residential and non-residential renovation obligation (not law): an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a running obligation passes to the heir under Energiedecreet art. 11.2/2.1, § 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Bij een overdracht in volle eigendom, geldt de renovatieverplichting."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris."}],"actor":{"text":"Heirs and legatees of a residential or non-residential building or unit.","evidenceIds":["e1","e2","e4"]},"action":{"text":"According to the pages, an inheritance does not itself start a renovation obligation; where an obligation was already running, it passes to the heir or legatee (statutory, Energiedecreet art. 11.2/2.1, § 1, second paragraph, 1°).","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The residential page adds that when one heir buys out another this is no longer an inheritance and a transfer in full ownership triggers the obligation.","evidenceIds":["e3"]}],"exceptions":[{"text":"Inheritance: not a transaction that triggers the obligation, according to the pages; the Energiebesluit articles do not name it among the triggering transactions.","evidenceIds":["e1","e2"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The passing of a running obligation to an heir or legatee is stated from the decree in lk-2b4bb183-43c5-43ae-b09e-b1f41c41499b. The residential page still says '5-jarige looptijd' in this passage; the instruments now say six years.","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the pages' reading on inheritance. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e1"],"note":"Atomic successor: an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a run"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e2"],"note":"Atomic successor: an inheritance is not a sale, exchange, gift or contribution to a legal person in full ownership and does not trigger the renovation obligation; a run"}]}
```

## lk-c4aabd5a-70fe-443d-aced-170b6f44c04c

- inputSha256: `884033fe365e0ba344bf1c08b509c8c4a00802b98b2510b666922812c5a0c267`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (cited), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (context), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (cited), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4aabd5a-70fe-443d-aced-170b6f44c04c","kind":"exception","title":"VEKA guidance pages on the residential and non-residential renovation obligation (not law): a share deal does not trigger the renovation obligation, because only the shareholding of the company changes and its property undergoes no transaction and stays with the same legal person","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"verplichting\ngeldt niet\nBij een share deal is er sprake van een overdracht of verkoop van aandelen.\nEnkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie)."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"Bij een share deal is er sprake van een overdracht of verkoop van aandelen.\nEnkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie)."}],"actor":{"text":"Buyers and sellers of shares in a company that owns a residential or non-residential building or unit.","evidenceIds":["e1","e2"]},"action":{"text":"According to the pages, treat a transfer or sale of shares as not triggering the renovation obligation for the company's buildings.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Share deal: no obligation, according to the pages.","evidenceIds":["e1","e2"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","No legal instrument read addresses share deals; the reading follows from the transactions the Energiebesluit names (arts. 9.3.4 and 9.3.1, § 1) and stays the agency's reading.","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the pages' reading on share deals. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e1"],"note":"Atomic successor: a share deal does not trigger the renovation obligation, because only the shareholding of the company changes and its property undergoes no transactio"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e2"],"note":"Atomic successor: a share deal does not trigger the renovation obligation, because only the shareholding of the company changes and its property undergoes no transactio"}]}
```

## lk-d88df858-7265-44d8-bf92-d9a2af248217

- inputSha256: `378b0c9eb390b0b7dbd02c884ec3f5f46b4c58fc0da74c649ab656f8aeafc2fd`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (cited), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88df858-7265-44d8-bf92-d9a2af248217","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), outer walls, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 2° to 4° and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 2°: only walls of (in)directly heated spaces count; cavity filling under STS 71-1; inside insulation with Rd ≥ 2 m²K/W placed under architect supervision or by a contractor with the competence certificate (or validated by a certificate holder); outside insulation with Rd ≥ 3 m²K/W; an extra layer below those values does not count for MVP but does for MVL","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of\naannemer begeleid door architect"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde\nmuuroppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°"}],"actor":{"text":"The contractor placing outer-wall insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e3"]},"action":{"text":"For the work to count, insulates outer walls of (in)directly heated spaces: cavity filling with materials, techniques and installers fully meeting the STS; inside insulation with a new layer of Rd at least 2 m²K/W; outside insulation with a new layer of Rd at least 3 m²K/W.","evidenceIds":["e1","e2","e11","e12","e13","e14"]},"conditions":[{"text":"Inside insulation: the sheet says 'by a certified contractor or a contractor supervised by an architect'; the binding text requires that the works are supervised by an architect registered with the Order of Architects who exercises a supervisory task, or that the materials are placed by a contractor whose manager or an employee holds, at the time of the works, the competence certificate for inside-wall insulation (art. 8.5.1, § 1, 8°); a contractor without that certificate has the quality of the work validated by a holder of the certificate.","evidenceIds":["e3","e15"]},{"text":"Related outer-wall works count only if sufficient new insulation is placed (sheet).","evidenceIds":["e5"]},{"text":"For MVP the Besluit Vlaamse Codex Wonen lists outer-wall insulation 'volgens de criteria door of krachtens' art. 6.4.1/1, § 1, first paragraph, 2° to 4°.","evidenceIds":["e16"]},{"text":"The sheet strongly recommends (it does not require) stating on the quote or invoice, for cavity filling, the brand, type, lambda value, cavity width and filled wall area.","evidenceIds":["e9"]}],"exceptions":[{"text":"An (additional) insulation layer with Rd below 2 m²K/W (inside) or 3 m²K/W (outside): footnote 5 says it does not qualify for MVP but does qualify for MVL.","evidenceIds":["e6","e7","e91"]},{"text":"Not eligible according to the sheet, among others: works on shared walls built against on both sides.","evidenceIds":["e8"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W (inside) and Rd ≥ 3 m²K/W (outside) for the new layer; cavity filling under the STS (the sheet names STS 71-1).","evidenceIds":["e13","e14","e3","e4","e2","e12"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). The legal basis and conditions of Mijn VerbouwLening were not read; the sheet's MVL statements stay guidance. In the extracted art. 6.4.1/1 table the architect or certificate condition stands next to the row for applications filed before 1 July 2025; which application rows it covers is not clear from the extraction. For MVP from 1 March 2026 see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12 (inside) and lk-5672d69b-afc4-46a3-9214-48a49ab329ef (outside). STS 71-1 and art. 8.5.1 are not archived or were not read.","The extraction prints the outside value as 'Rd 3 ≥ m²K/W'; it is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3°.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency, not a stated requirement.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the outer-wall category. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: outer-wall insulation (cavity, inside, outside)"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5
- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is
- behandeling tegen optrekkend vocht door waterkerende laag of injectie muren (zie categorie
voorbereidingswerken isolatie)
- behandeling tegen kelder- en huiszwam, incl. verwijderen aangetast hout, reinigen aangetaste delen,
vervangen verwijderd hout en chemische behandeling oppervlakken (zie categorie voorbereidingswerken
isolatie)
- (isolatie)werken aan gemeenschappelijke buitenmuren van gesloten/halfopen bebouwing
- kaleien
- spuitkurk indien niet samen aangebracht met nieuwe buitenmuurisolatie
- natte of droge bepleistering op binnenkant van buitenmuur (gips-, kalk-, en leembepleistering), ook niet
wanneer de isolatie langs de binnenkant van de buitenmuur wordt geplaatst
- bevloering van balkon
- muurbekledingen (lambriseringen), coatings, waterdichte cementeringen, elektro-osmose...
- siliconenharsbepleistering of andere niet-kalkgebonden bepleistering
- uitslijpen en hervoegen van een bestaande gevel
- vloer- en wanddrainage, pompinstallaties en pompputten
- na-isolatie van al deels geïsoleerde spouwen
- afwerking van buitenmuren (gevelbekleding) bij bestaande isolatie of nieuwe spouwmuurisolatie
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-8496503d-1101-4a38-9c7b-6dce029309aa, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-8496503d-1101-4a38-9c7b-6dce029309aa, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-8496503d-1101-4a38-9c7b-6dce029309aa, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539db5fe-9237-4af6-801a-3a2a7a12eecc, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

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

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- dakrenovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5
- afwerking binnenkant van dak (bv. gipsplaten)
- natte of droge kalkbepleistering (gyproc) op muren en plafonds
- afdak boven een niet-gesloten ruimte, bijvoorbeeld boven een terras
- vervangen van een deel van de dakbedekking door zonnepanelen
- reinigen van de dakbedekking en het voorzien van een waterdichte verflaag/coating
- wegnemen en terugplaatsen van zonnepanelen
- overzetdak over asbesthoudende dakbedekking
- isolatie zoldervloer na isolatie hellend dak van dezelfde ruimte (en omgekeerd)
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde
- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde
Buitenmuur
KOMT IN AANMERKING
enkel werken aan buitenmuren van (in)direct verwarmde ruimtes
isolatiewerken:
- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1
- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of
aannemer begeleid door architect
```

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- verwijdering van asbesthoudende gevelbekleding4
- afbraak en plaatsing van borstweringen en balustrades bij balkons
- herstelling van betonrot bij balkons
- voegen van een nieuw aangebrachte gevelsteen
- dorpels, gevelplinten en venstertabletten
- afbraak en opbouw van buitenmuren, incl. dragende en steunende elementen
instructies voor aannemers SNELSTARTKAART 5/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- naakte gemeenschappelijke muren (wachtmuren) waartegen niet gebouwd is/wordt
- bouwuitbreidingen, inclusief het afbreken en verplaatsen van een buitenmuur om de woning te vergroten
- plaatsing gevelsteen, gevelbekleding (bv. leien, pannen, plaatmateriaal, volkern, schroten…) en
gevelbepleistering (bv. siliconenhars, kurk…), indien isolatie langs buitenkant van de buitenmuur
- verwijderen oude spouwmuurisolatie bij het aanbrengen van nieuwe spouwmuurisolatie
- verbreden dakranden
KOMT NIET IN AANMERKING
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

### flemish-residential-renovation-obligation p-5bada4b7a72658ea28c8fb03 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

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

### flemish-residential-renovation-obligation p-f7f1919a72f37e78fd552c6f (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721, lk-c4294ced-f022-4061-a427-399d68f06bed)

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

### flemish-residential-renovation-obligation p-dd45628cdc4da693260935df (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721, lk-c4294ced-f022-4061-a427-399d68f06bed, lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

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

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721, lk-c4294ced-f022-4061-a427-399d68f06bed)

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

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721, lk-c4294ced-f022-4061-a427-399d68f06bed, lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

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

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721, lk-c4294ced-f022-4061-a427-399d68f06bed, lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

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

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (cited by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-contractor-information-sheet p-5ab7db4e0789ee47e0ddde69 (context by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

```text
prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf
o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):
https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-
woongebouw_08_2025_cedt2k.pdf
• Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp) (indiens reeds gekend ook voor
aanvraag MVL)
• in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen
pakketlabel van de combinatie gascondensatieketel+luchtwaterwarmtepomp in kwestie, dan kunt u als aannemer
instructies voor aannemers SNELSTARTKAART 3/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
aan de fabrikant vragen er een op te maken (bv. via de website https://tool.label-pack-a-
plus.eu/packagelabel/spaceheater/calculateprefheatpump)
• indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de
warmtepomp niet (meer) actief kan koelen (geen airconditioning)
• indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale
verwarming is, als bewijs dat het toestel actief mag koelen (wel airconditioning)
Aandachtspunten
• De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn.
```

### mvp-technical-ministerial-decree-2022 p-6a406d1bd14a95be82359259 (context by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc, lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
...
```

### mvp-technical-ministerial-decree-2022 p-9c60ca8940341fc657c1f8f0 (cited by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc, lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
De aanvrager toont aan dat voldaan is aan één van de eisen vermeld in artikel 5.189, §2, vierde lid van het Besluit Vlaamse Codex Wonen, door bij de aanvraag , vermeld in artikel 5.190, §1, eerste lid, van hetzelfde besluit, één van de volgende bewijsstukken te voegen:
1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° een energieprestatiecertificaat residentiële gebouwen, dat dateert vanaf 2 januari 2024 en van na de uitgevoerde werken, dat aantoont dat voldaan is aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
```

### mvp-technical-ministerial-decree-2022 p-a6a3a09ca4e7b7fb470e58d3 (context by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc, lk-8496503d-1101-4a38-9c7b-6dce029309aa)

```text
Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 6°, a), van het Besluit Vlaamse Codex Wonen van 2021, voegt de aanvrager bij de aanvraag, vermeld in artikel 5.190, § 1 eerste lid van hetzelfde besluit, het attest van een erkend keuringsorgaan dat de conformiteit van de installatie met het Algemeen Reglement op de Electrische Installaties aantoont.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-539db5fe-9237-4af6-801a-3a2a7a12eecc)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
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

### flemish-single-desk-premiums-decree-2022-02-04 p-21339a0f505b75968765ccb6 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 32. In artikel 12.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "artikel 6.4.1/1, eerste lid, 1°, artikel 6.4.1/1/2, artikel 6.4.1/4, artikel 6.4.1/5, § 1, 1° " vervangen door de zinsnede "artikel 6.4.1/1 en artikel 6.4.1/5".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-98d317152e7839fe62291aa9 (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:
"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f5ed7b4cbfc92756f8c29b4 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
Art. 34. Aan titel XII, hoofdstuk III van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, wordt een artikel 12.3.27 toegevoegd, dat luidt als volgt:
"Art. 12.3.27. In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen hoger is dan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 3°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, van de Vlaamse Codex Wonen van 2021, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.
In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 2°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.".
Hoofdstuk 3. - Wijzigingen van het Besluit Vlaamse Codex Wonen van 2021
```

### flemish-energy-decree-2010 p-ed8d4c715800e41c9c370ed8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-b5346c4a2ca5b12fada143bb (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-energy-decree-2010 p-1f77c33cd819a729c5efa8d8 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65)

```text
...
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1° 29.220 euro voor een alleenstaande;
2° 43.820 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3° 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2° het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3° het vierde lid wordt opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-a5c980329a70519675c352cb (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-09d24244780d49baf595ce7c (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-8cf9410b2980835166b6f08a (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (cited by lk-c4294ced-f022-4061-a427-399d68f06bed, lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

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

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (context by lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

```text
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Indien het label niet tijdig behaald wordt, kan een administratieve geldboete opgelegd worden van 500 euro tot 200.000 euro. Er wordt dan een nieuwe termijn opgelegd waarbinnen het label moet behaald worden.
Bijzondere situaties
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Geldt de renovatieverplichting voor een residentieel beschermd gebouw (erfgoed)?
Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen.
Vallen een vakantiewoning of een tweede verblijf onder de renovatieverplichting?
Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven.
Geldt de renovatieverplichting ook bij de aankoop van 1 appartement binnen een gebouw met mede-eigendom?
Ja. Het renoveren tot label D of beter is een wettelijke verplichting voor elk appartement dat vanaf 2023 wordt aangekocht, ook als de andere appartementen niet van eigenaar veranderen. Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.
Wettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1).
Het weigeren van deze werken is voor de andere eigenaren geen goede zaak. Op termijn zal ook hun appartement verkocht worden en onder de renovatieverplichting vallen. Het blokkeren van de nodige energetische renovatiewerken aan de gemeenschappelijke delen doet dus de toekomstige waarde van alle appartementen in het gebouw verminderen.
Als op de algemene vergadering niet de nodige meerderheid zou behaald worden om wettelijk verplichte werken uit te voeren, bvb. dakisolatie of de renovatieverplichting, kan de mede-eigenaar naar de vrederechter gaan om een beslissing die hem een persoonlijk nadeel oplevert, nietig te laten verklaren.
Wat als er ook een niet-residentiële functie voorkomt in de woning of het appartement, bijv. een dokterspraktijk?
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten. Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming gelijk is aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel kan bepaald worden, is de hoofdbestemming van de gebouweenheid niet-residentieel en valt de gebouweenheid onder de niet-residentiële renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-c4aabd5a-70fe-443d-aced-170b6f44c04c)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

