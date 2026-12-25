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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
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

## lk-489c04b5-e517-4cd7-a846-e29697b65566

- inputSha256: `65985fd50754f41137fe8bd557d7be94248630b6205f8cd938d3362adac57493`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (cited), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-489c04b5-e517-4cd7-a846-e29697b65566","kind":"obligation","title":"VEKA residential guidance page (not law) on the mention duties after a transfer: it says that whoever sells, exchanges, gives, contributes in full ownership, or creates or transfers a building right or long lease on, a residential building with label E or F must mention the renovation obligation in the related advertising, and that where a renovation obligation applies it must also be mentioned in the private agreement and the authentic deed; the binding Energiedecreet art. 11.2/2.1, § 2 (version from 1 September 2026) words these duties without any label condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid."}],"actor":{"text":"Transferors of residential buildings and those drawing up the private agreement and the authentic deed, as the page describes them.","evidenceIds":["e1","e2"]},"action":{"text":"According to the page: for a residential building with label E or F, mention in the related advertising that a renovation obligation rests on the building; where a renovation obligation applies, mention it in the private agreement (compromis) and the authentic deed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Binding text: whoever sells, exchanges, gives or contributes to a legal person in full ownership a residential or non-residential building (unit), or creates or transfers a building right or long lease on it, must state in the related advertising that obligations as referred to in § 1 apply; whoever draws up a private agreement for such a transaction must state it; the instrumenting official drawing up the authentic deed must state which obligations apply. None of these is limited by label.","evidenceIds":["e4","e5","e6"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (flemish-residential-renovation-obligation, INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded). The page's limitation to labels E and F is its own wording and must not be read as narrowing the decree.","The binding duties are held as separate records: lk-d8bb8f66-057f-4f1a-a67f-f0c4cd3e5171 (advertising), lk-4c18fbe1-300a-40b7-a59f-87df4672f489 (private agreement) and lk-d22ccca8-cf49-43d4-b073-6b73af54f764 (authentic deed). This record keeps only the page's reading and its difference from the decree.","The page adds that tenants generally have no duties under the residential obligation but will have to reckon with nuisance from the new owner's works; that remark concerns another person and is not an exception to the mention duties.","This concerns property transfers, not construction work; it is recorded because renovation contractors are often asked about it. Flie has no role in it.","LR5 improvement 2026-12-24: after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108), which found this record a duplicate of the binding mention-duty records and the label limit given as the rule, and proposed a merge: the survivors are not assigned to this improvement and cannot receive the MERGED_FROM back-edge, so the record was narrowed to the page's reading, with the binding wording quoted beside it and cross-references to the survivors; the tenant quotation e3 was removed and its remark moved to a limitation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9

- inputSha256: `1aa8f2d583e9c6a820eb078d96d755c346dd7ab5c882cb6c156a048631e139ce`
- dependencyDigests: `{"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3": "1e9deb0703a6219af6225796d68ea491dcf531cc88de56f18e1083a0320f7388"}`
- passages: flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010-codex-2027-01-07/p-2286f920123cdf9e84c80d17 (context), flemish-energy-decree-2010-codex-2027-01-07/p-97b8ed07513f240381bd16ba (cited), flemish-energy-decree-2010-codex-2027-01-07/p-b4fb9bcddce4c29428722c59 (context), flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (context), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (context), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (cited), flemish-energy-decree-2010/p-f10201bb899e21e460807169 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","kind":"threshold","title":"Energiebesluit art. 9.3.4, first paragraph, 2° to 5° (version from 1 September 2026; same text in the Codex version valid on 7 January 2027): for authentic deeds executed from 1 January 2028, residential buildings and units must reach label C within six years; from 1 January 2035 label B for single-family houses and collective residential buildings and label C for apartments; from 1 January 2040 label A and label B; from 1 January 2045 label A for both; the abolition of these steps announced in the 2024-2029 coalition agreement is not in the instrument","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e3","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-97b8ed07513f240381bd16ba","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-59037c7db77b41b2e0fd59ba","versionId":"1454301","versionStart":"2022-09-01","quote":"De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen."}],"actor":{"text":"The owner, building-right holder or long leaseholder of the residential building or unit, each of them where there are several (art. 9.3.6).","evidenceIds":["e6"]},"action":{"text":"Reach, within at most six years of the date of the authentic deed, the label set for the date on which the deed is executed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Deed executed from 1 January 2028: label C for single-family houses, collective residential buildings and apartments.","evidenceIds":["e2","e3"]},{"text":"Deed executed from 1 January 2035: label B for single-family houses and collective residential buildings, label C for apartments; from 1 January 2040: label A and label B; from 1 January 2045: label A for both.","evidenceIds":["e2","e3"]},{"text":"The guidance page reports that the 2024-2029 Flemish coalition agreement announced limiting the obligation to the current level of label D and abolishing the further path, which was set with tightenings in 2028, 2035, 2040 and 2045; this is an announcement reported by guidance, not an adopted rule.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Label C (2028), B or C (2035), A or B (2040), A (2045), depending on the deed date and on whether the unit is a single-family house or collective residential building or an apartment.","evidenceIds":["e2"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.4, version 1546005 from 1 September 2026, the only archived version, and the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07), which still lists these steps. No archived instrument abolishes them.","Conflicting sources: the guidance page reports the coalition agreement's announcement; the instrument in force keeps the steps. Under the project's rule on conflicting sources the instrument's value is the default until a legal instrument changes it; an announcement is not law. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","Label D for deeds from 1 January 2023 is stated in lk-388e2baf-ac41-4b8d-bd31-200a54d19de3; the qualifying transactions in lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3; the exemptions in lk-adc709ec-f8de-4d08-825a-a480efe9a538. The page also announces a 'genuanceerd handhavingskader' still to be worked out; that is not an adopted rule.","LR5 improvement 2026-12-24: split from the compound record lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the later label steps of art. 9.3.4, first paragraph, 2° to 5°. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","evidenceIds":["e4","e5"],"note":"Atomic successor: the art. 9.3.4 label path from 2028, with the announcement as guidance"},{"type":"DEPENDS_ON","target":"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3","evidenceIds":["e1"],"note":"The levels apply after the transactions named in art. 9.3.4, first paragraph, stated in the target."}]}
```

## lk-539fb210-c6d8-4956-a3f0-921d3d10f745

- inputSha256: `829ce0332936987922e806fdd5ec98ff211ae3981eb940960ab55f7a5da70386`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (published 1 June 2026): eligible insulation works are new roof or attic-floor insulation of (in)directly heated spaces with Rd ≥ 4.5 m²K/W (roof windows and domes Ug ≤ 1.0 W/m²K), cavity wall filling under STS 71-1, inner-side wall insulation with Rd ≥ 2 m²K/W by a certified contractor or a contractor supervised by an architect, outer-side wall insulation with Rd ≥ 3 m²K/W, and floor or basement-ceiling insulation with Rd ≥ 2 m²K/W; related renovation works count only if sufficient new insulation is placed, and the sheet lists works that never count, such as an extra layer below the minimum Rd, interior finishing and an overlay roof over asbestos roofing","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"dakrenovatie zonder plaatsing voldoende nieuwe isolatie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"overzetdak over asbesthoudende dakbedekking"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"afwerking binnenkant van dak (bv. gipsplaten)"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of"},{"id":"e11","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"aannemer begeleid door architect"},{"id":"e12","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e13","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e14","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e15","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een"},{"id":"e16","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"verwarmde ruimte, met Rd ≥ 2 m²K/W"},{"id":"e17","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5"},{"id":"e18","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"werken aan vloeren van tussenverdiepingen (= binnenrenovatie)"},{"id":"e19","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e20","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e26","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K"}],"actor":{"text":"The contractor advising and invoicing a customer who applies for Mijn VerbouwPremie or Mijn VerbouwLening for insulation works.","evidenceIds":["e1"]},"action":{"text":"Places insulation that meets the stated minimum thermal resistance for the category and states the technical data (area, brand and type, lambda value, Rd value; for cavity filling also cavity width and filled wall area) on the quote or invoice.","evidenceIds":["e1","e8","e20"]},"conditions":[{"text":"Roof or attic floor: only (in)directly heated spaces, Rd ≥ 4.5 m²K/W; roof windows and domes with Ug ≤ 1.0 W/m²K.","evidenceIds":["e1","e3"]},{"text":"Outer walls: only walls of (in)directly heated spaces; cavity filling under STS 71-1; inner-side insulation Rd ≥ 2 m²K/W, by a certified contractor or a contractor supervised by an architect; outer-side insulation Rd ≥ 3 m²K/W (the extraction reads 'Rd 3 ≥ m²K/W').","evidenceIds":["e9","e10","e11","e12","e19"]},{"text":"Floors: new insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space, Rd ≥ 2 m²K/W.","evidenceIds":["e15","e16"]},{"text":"Related renovation works (for example roof structure, waterproofing, gutters, facade cladding, screed) count only when sufficient new insulation is placed.","evidenceIds":["e2","e13"]}],"exceptions":[{"text":"Not eligible, among others: roof renovation without sufficient new insulation; an extra layer below the minimum Rd; interior finishing of the roof; an overlay roof over asbestos-containing roofing; works on intermediate floors.","evidenceIds":["e4","e5","e6","e7","e14","e17","e18"]}],"quantities":[{"text":"Rd ≥ 4.5 m²K/W (roof), Rd ≥ 2 m²K/W (inner wall, floor), Rd ≥ 3 m²K/W (outer wall), Ug ≤ 1.0 W/m²K (roof windows and domes).","evidenceIds":["e1","e3","e10","e12","e16"]},{"text":"The sheet's values match the criteria of art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (roof 4.5, outside wall 3, inside wall 2, floor 2 m²K/W; cavity filling fully under the STS) and art. 5.189, § 2, first paragraph, 1°, f) of the Besluit Vlaamse Codex Wonen van 2021 (roof domes Ug ≤ 1.0 W/m²K).","evidenceIds":["e21","e22","e23","e24","e25","e26"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The Rd and Ug values are stated in guidance; follow-up 10 December 2026: they match the binding criteria, quoted here. Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here. The detailed technical conditions of the ministerial decree of 25 February 2026 are in separate propositions. STS 71-1 is still not archived.","The outer-wall value printed as 'Rd 3 ≥ m²K/W' in the extraction is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3° of the Energiebesluit.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-24: split into lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c (roof and attic floor), lk-d88df858-7265-44d8-bf92-d9a2af248217 (outer walls) and lk-248bae32-d392-497a-93cd-dc58f5b93b01 (floors), after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108); the successors limit the Ug requirement and the below-minimum exclusion to MVP as the sheet's footnotes 3 and 5 say, state the technical invoice data as a recommendation and quote the binding inside-wall condition. This record keeps its text and history and is no longer current."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the separate eligibility rules for roof or attic floor, outer walls and floors (each with its own threshold and binding basis in Energiebesluit art. 6.4.1/1, § 1 and Besluit Vlaamse Codex Wonen art. 5.189, § 2), the related-works rule and exclusion lists; blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found these separate rules, the MVP-only minima wrongly applied to Mijn VerbouwLening and recommended invoice data stated as a duty. Original meaning and history are kept unchanged.","successorIds":["lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c","lk-d88df858-7265-44d8-bf92-d9a2af248217","lk-248bae32-d392-497a-93cd-dc58f5b93b01"]}}
```

## lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7

- inputSha256: `f4cb4353925f2fcfcf88e9ac372858da4ebbaed7f9c7f2e732e92cca710fe0ee`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (context), flemish-nonresidential-renovation-obligation/p-449b15b4d242690870e003f8 (cited), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (cited), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7","kind":"exception","title":"VEKA guidance page on the non-residential renovation obligation (not law): notarial deeds with declaratory effect (akten met declaratieve werking) do not trigger the non-residential renovation obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-449b15b4d242690870e003f8","quote":"Notariële akten met declaratieve werking Renovatie-"},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-c2f308e27cda6bcac8716eac","quote":"geldt niet Bij akten met een declaratieve werking geldt de renovatieverplichting niet"}],"actor":{"text":"Parties to a notarial deed with declaratory effect concerning a non-residential building or unit.","evidenceIds":["e1","e2"]},"action":{"text":"According to the page, treat a deed with declaratory effect as not triggering the non-residential renovation obligation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Deeds with declaratory effect: no obligation, according to the non-residential page.","evidenceIds":["e2"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The page gives no reason and does not say which deeds have declaratory effect; no legal instrument read addresses them, and the residential page does not mention them. Energiebesluit art. 9.3.1, § 1 (version from 1 September 2026, lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4) names a sale, exchange, gift or contribution to a legal person in full ownership and the creation or transfer of a building right or long lease.","LR5 improvement 2026-12-24: split from the compound record lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the non-residential page's reading on declaratory deeds. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e1","e2"],"note":"Atomic successor: the page's reading on declaratory deeds"}]}
```

## lk-7bfcc303-f178-4180-a70f-15952a771642

- inputSha256: `462ffde666c81a79c464a4fb115648a1024391bb51d45d03951d5e74df52fef8`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (context), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bfcc303-f178-4180-a70f-15952a771642","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 15 (in force from 1 July 2022): inserted in Energiebesluit art. 6.4.1/1/5 the rule that the premium for a control device can only be paid for invoices dated in the 24 months before the application date; the article (version from 10 September 2022) keeps the rule, for a premium limited to investments executed and invoiced from 1 January 2021 to 31 December 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-dda06e328736e0f20ec97cec","quote":"Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:\n\"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Investors applying for the Energiebesluit art. 6.4.1/1/5 control-device premium.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 15 inserted the 24-month invoice window; the current article still provides that the premium can only be paid for invoices dated in the 24 months before the application date.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The premium covers only investments executed and invoiced from 1 January 2021 to 31 December 2024.","evidenceIds":["e3"]},{"text":"Art. 15 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]}],"timing":[{"text":"Invoices dated within the 24 months before the application date.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The premium itself, its amount and the last application date that follows from the window are stated in lk-c8c22825-c590-4228-a000-13bbc3d4e5f6.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the art. 6.4.1/1/5 invoice window inserted by art. 15. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 15 (Energiebesluit art. 6.4.1/1/5)"},{"type":"AMENDS","target":"lk-c8c22825-c590-4228-a000-13bbc3d4e5f6","evidenceIds":["e1","e2"],"note":"Inserted the 24-month invoice window that the target states as part of art. 6.4.1/1/5."}]}
```

## lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae

- inputSha256: `5a85f7e9d79843af924dd804dfa156d97f746e1fc603ba273b64e74379db4b8f`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (cited), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","kind":"reference","title":"Flemish residential renovation obligation (government guidance page): the planned tightening to labels C, B and A for purchases from 2028, 2035, 2040 and 2045 (target label A for every home by 2050) is announced to be abolished by the 2024-2029 Flemish coalition agreement, keeping label D; separately, from 1 January 2030 a new energy standard in the minimum housing quality standards requires rented homes to reach a minimum EPC label that tightens gradually","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b72bf2cd0ac65920ce121f8f","quote":"Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt."}],"actor":{"text":"Owners of residential units in Flanders (new owners; landlords for the 2030 standard).","evidenceIds":["e1","e3"]},"action":{"text":"Plan renovations knowing that the label D target is announced to stay and that rented homes must meet a minimum label from 2030.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The abolition of the tightening path and the nuanced enforcement framework are announcements in the coalition agreement, not adopted rules, according to the page.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Tightening steps once planned for purchases from 2028, 2035, 2040 and 2045; minimum energy standard for rented homes from 1 January 2030.","evidenceIds":["e2","e3"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","An announcement in a coalition agreement is not law. Under the project's rule on conflicting sources, the value of the legal instrument in force stays the default until a legal instrument changes it; the next limitation records what the archived decision says about the 2028 step. The 2030 rental standard is in housing law (Vlaamse Codex Wonen), not read.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decision art. 9.3.4 (flemish-energy-decree-2010, article version from 1 September 2026; the archive holds no future version of the article) still lists label C for deeds from 1 January 2028 and the further steps for deeds from 1 January 2035, 2040 and 2045. In the saved texts the tightening path is therefore still in the legal instrument and its abolition is only an announcement on a guidance page; the two differ, and the instrument is the default.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-24: split into lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9 (art. 9.3.4 label path from 2028, the instrument leading and the announced abolition as guidance) and lk-b3e10850-1e86-4507-9592-ef5c529acf85 (2030 minimum energy standard for dwellings, Vlaamse Codex Wonen art. 3.1, § 1, 9°, its content UNKNOWN), after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108). This record keeps its text and history and is no longer current."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the art. 9.3.4 label path for deeds from 2028 (with the coalition-agreement announcement of its abolition) and a separate minimum energy standard for rented dwellings from 2030 in housing-quality law; blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found two unrelated rules with different actors and instruments, and the announcement leading over the instrument. Original meaning and history are kept unchanged.","successorIds":["lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","lk-b3e10850-1e86-4507-9592-ef5c529acf85"]}}
```

## lk-b3e10850-1e86-4507-9592-ef5c529acf85

- inputSha256: `f030dac2277e4a690fffd595d321a0e5fd67c571d021a5f1a72e7479b1b224e3`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (context), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context), flemish-housing-codex-decree-2020-07-17/p-6dcdf3bb004b6f5df79688c2 (context), flemish-housing-codex-decree-2020-07-17/p-1b64f0318bac36632bc802ff (cited), flemish-housing-codex-decree-2020-07-17/p-f836da164f9fd78601631ba5 (context), flemish-housing-codex-decree-2020-07-17/p-168c7aad89765149216a2979 (cited), flemish-housing-codex-decree-2020-07-17/p-6533cc508f485300f216e642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e10850-1e86-4507-9592-ef5c529acf85","kind":"obligation","title":"VEKA residential guidance page (not law): from 1 January 2030 a new energy standard in the minimum housing-quality standards requires rented dwellings to reach a minimum EPC label that tightens gradually; the Vlaamse Codex Wonen art. 3.1, § 1, 9° (version from 30 March 2026) requires every dwelling to meet minimum energy-performance requirements set further by the Flemish Government, but the Government's standard, its date and its label were not found in the archived texts and stay UNKNOWN","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b72bf2cd0ac65920ce121f8f","quote":"Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt."},{"id":"e2","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-1b64f0318bac36632bc802ff","versionId":"1540975","versionStart":"2026-03-30","quote":"§1. Elke woning moet op de volgende vlakken voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, die door de Vlaamse Regering nader bepaald worden:"},{"id":"e3","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-1b64f0318bac36632bc802ff","versionId":"1540975","versionStart":"2026-03-30","quote":"9° de minimale energetische prestaties;"},{"id":"e4","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-168c7aad89765149216a2979","versionId":"1540975","versionStart":"2026-03-30","quote":"Onder de voorwaarden die de Vlaamse Regering bepaalt, kan de Vlaamse Regering voor een woning die een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, een gemotiveerde afwijking toestaan van de vereisten en normen met betrekking tot de minimale energetische prestaties, vermeld in paragraaf 1, eerste lid, 9°. De Vlaamse Regering bepaalt de aard van die afwijkingen."}],"actor":{"text":"According to the page, landlords of rented dwellings; the archived decree states the requirement for every dwelling and does not name a duty-bearer in the passage read.","evidenceIds":["e1","e2"]},"action":{"text":"According to the page, from 1 January 2030 a rented dwelling must reach a minimum EPC label that tightens gradually; the decree requires every dwelling to meet minimum energy-performance requirements as further set by the Government.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The Government may, under conditions it sets, allow a reasoned derogation from the minimum energy-performance requirements for a dwelling that is a protected monument, part of a townscape or village view, or on the established inventory of architectural heritage.","evidenceIds":["e4"]}],"timing":[{"text":"From 1 January 2030, according to the page; the date was not found in a legal instrument.","evidenceIds":["e1"]}],"limitations":["Source: Vlaamse Codex Wonen van 2021 (flemish-housing-codex-decree-2020-07-17, Codex Vlaanderen, LEGISLATION), art. 3.1, version 1540975 from 30 March 2026. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","The Government's implementing standard for minimum energy performance (label, start date, tightening path, application to rented dwellings) was not found in the archived Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021) by a text search; its content stays UNKNOWN and nothing here can be used to tell a landlord which label applies.","This is a different rule from the renovation obligation after a transaction (Energiebesluit art. 9.3.4): different instrument, trigger and duty-bearer.","LR5 improvement 2026-12-24: split from the compound record lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the 2030 minimum energy standard for dwellings. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","evidenceIds":["e1"],"note":"Atomic successor: the 2030 minimum energy standard for dwellings (housing quality), kept UNKNOWN in its content"}]}
```

## lk-c984fa50-667c-4e0b-946f-f8813a9f7a06

- inputSha256: `d36e640042645d834ecdff4f1c594a9c04d524859051215d623a6e78dd91446a`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (context), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010-codex-2027-01-07/p-2ede9f1f7c2dd305722d99ff (context), flemish-energy-decree-2010-codex-2027-01-07/p-30158154461be38e14223f34 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-ac55ea6b76eaaa0d60342e72 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c984fa50-667c-4e0b-946f-f8813a9f7a06","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 14, 1° (in force from 1 July 2022): inserted in Energiebesluit art. 6.4.1/1/4, § 1 the rule that payment of the premium for thorough energy renovation is requested at the latest within twelve months after its five-year term; the current § 1 (version from 1 January 2026, same in the Codex text valid on 7 January 2027) keeps the rule, and § 5 limits premiums under the application procedure as in force on 1 January 2025 to applications up to 30 June 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1dec4f426eea355038b59452","quote":"1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:\n\"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid.\""},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025"},{"id":"e5","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-30158154461be38e14223f34","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Applicants for the Energiebesluit art. 6.4.1/1/4 premium for thorough energy renovation of a dwelling, collective residential building or housing unit, paid by the electricity distribution system operator.","evidenceIds":["e1","e2"]},"action":{"text":"Art. 14, 1° inserted the payment-request deadline; under the current text the payment request is filed with the distribution system operator at the latest within twelve months after the five-year term of § 1 has expired.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Current text: the starting EPC must date from 2019 or later and from 31 December 2025 at the latest (§ 1, second paragraph, 1°).","evidenceIds":["e4"]},{"text":"Art. 14 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]}],"timing":[{"text":"Twelve months after the five-year term; premiums under the application procedure as in force on 1 January 2025 can be applied for until 30 June 2026 (§ 5).","evidenceIds":["e2","e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The inserted paragraph referred to the five-year term 'vermeld in het vierde lid'; the current § 1 refers to the term 'vermeld in het derde lid'. How § 5 interacts with the twelve-month payment window for requests filed after 30 June 2026 was not established. Art. 14, 2° (a condition in § 3 for investments on a final invoice, application before 1 July 2022) is not covered here.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the art. 6.4.1/1/4 payment-request deadline inserted by art. 14, 1°. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 14, 1° (Energiebesluit art. 6.4.1/1/4)"}]}
```

## lk-d88df858-7265-44d8-bf92-d9a2af248217

- inputSha256: `378b0c9eb390b0b7dbd02c884ec3f5f46b4c58fc0da74c649ab656f8aeafc2fd`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (cited), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88df858-7265-44d8-bf92-d9a2af248217","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), outer walls, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 2° to 4° and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 2°: only walls of (in)directly heated spaces count; cavity filling under STS 71-1; inside insulation with Rd ≥ 2 m²K/W placed under architect supervision or by a contractor with the competence certificate (or validated by a certificate holder); outside insulation with Rd ≥ 3 m²K/W; an extra layer below those values does not count for MVP but does for MVL","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of\naannemer begeleid door architect"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde\nmuuroppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°"}],"actor":{"text":"The contractor placing outer-wall insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e3"]},"action":{"text":"For the work to count, insulates outer walls of (in)directly heated spaces: cavity filling with materials, techniques and installers fully meeting the STS; inside insulation with a new layer of Rd at least 2 m²K/W; outside insulation with a new layer of Rd at least 3 m²K/W.","evidenceIds":["e1","e2","e11","e12","e13","e14"]},"conditions":[{"text":"Inside insulation: the sheet says 'by a certified contractor or a contractor supervised by an architect'; the binding text requires that the works are supervised by an architect registered with the Order of Architects who exercises a supervisory task, or that the materials are placed by a contractor whose manager or an employee holds, at the time of the works, the competence certificate for inside-wall insulation (art. 8.5.1, § 1, 8°); a contractor without that certificate has the quality of the work validated by a holder of the certificate.","evidenceIds":["e3","e15"]},{"text":"Related outer-wall works count only if sufficient new insulation is placed (sheet).","evidenceIds":["e5"]},{"text":"For MVP the Besluit Vlaamse Codex Wonen lists outer-wall insulation 'volgens de criteria door of krachtens' art. 6.4.1/1, § 1, first paragraph, 2° to 4°.","evidenceIds":["e16"]},{"text":"The sheet strongly recommends (it does not require) stating on the quote or invoice, for cavity filling, the brand, type, lambda value, cavity width and filled wall area.","evidenceIds":["e9"]}],"exceptions":[{"text":"An (additional) insulation layer with Rd below 2 m²K/W (inside) or 3 m²K/W (outside): footnote 5 says it does not qualify for MVP but does qualify for MVL.","evidenceIds":["e6","e7","e91"]},{"text":"Not eligible according to the sheet, among others: works on shared walls built against on both sides.","evidenceIds":["e8"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W (inside) and Rd ≥ 3 m²K/W (outside) for the new layer; cavity filling under the STS (the sheet names STS 71-1).","evidenceIds":["e13","e14","e3","e4","e2","e12"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). The legal basis and conditions of Mijn VerbouwLening were not read; the sheet's MVL statements stay guidance. In the extracted art. 6.4.1/1 table the architect or certificate condition stands next to the row for applications filed before 1 July 2025; which application rows it covers is not clear from the extraction. For MVP from 1 March 2026 see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12 (inside) and lk-5672d69b-afc4-46a3-9214-48a49ab329ef (outside). STS 71-1 and art. 8.5.1 are not archived or were not read.","The extraction prints the outside value as 'Rd 3 ≥ m²K/W'; it is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3°.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency, not a stated requirement.","LR5 improvement 2026-12-24: split from the compound record lk-539fb210-c6d8-4956-a3f0-921d3d10f745 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules per work category in one record, the MVP-only minima applied to MVL and recommended invoice data presented as a duty; this record states the outer-wall category. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: outer-wall insulation (cavity, inside, outside)"}]}
```

## lk-ebb0a008-8d96-4223-866c-79e67f86cb91

- inputSha256: `cf9ee19024e03e0f96a13e67e74ea7d60552e4a2236d4744354d254149982a0e`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e2c4b16bdbb1d0b19149b207 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-single-desk-premiums-decree-2022-02-04/p-21339a0f505b75968765ccb6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-98d317152e7839fe62291aa9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6f5ed7b4cbfc92756f8c29b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","kind":"deadline","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 14, 15, 17 and 33: the payment of the Energy Decision art. 6.4.1/1/4 premium is requested within twelve months after its five-year term; the art. 6.4.1/1/5 premium is paid only for invoices dated in the 24 months before the request; the art. 6.4.1/3 premium is requested within twelve months of the EPC issued at construction, once per dwelling; and premiums requested before 1 January 2023 may cover invoices dated in the 27 months before the request","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1dec4f426eea355038b59452","quote":"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-dda06e328736e0f20ec97cec","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e2c4b16bdbb1d0b19149b207","quote":"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-98d317152e7839fe62291aa9","quote":"kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum."}],"actor":{"text":"Investors requesting the listed Flemish energy premiums.","evidenceIds":["e1","e3"]},"action":{"text":"Respect the request deadlines and invoice-age windows.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Twelve months after the five-year term (art. 6.4.1/1/4); twelve months after the EPC at construction (art. 6.4.1/3); invoices within 24 months, or 27 months for requests before 1 January 2023.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The content of the premiums of arts. 6.4.1/1/4, 6.4.1/1/5 and 6.4.1/3 was not read in this batch; only the inserted deadlines are proposed.","Checked by Fable on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010) art. 12.3.8 (the 27-month window) is shown without text ('...') from 1 July 2025 and art. 6.4.1/3 from 1 January 2026, so those two rules are no longer in the decision. Art. 6.4.1/1/4 § 1 (version from 1 January 2026) still requires the payment request within twelve months after the five-year term, and art. 6.4.1/1/5 (version from 10 September 2022) still has the 24-month invoice window, for a premium limited to investments invoiced up to 31 December 2024.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-24: split into lk-c984fa50-667c-4e0b-946f-f8813a9f7a06 (art. 14, 1°, art. 6.4.1/1/4, with the 30 June 2026 cut-off of § 5), lk-7bfcc303-f178-4180-a70f-15952a771642 (art. 15, art. 6.4.1/1/5, investments 2021-2024), lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1 (art. 17, art. 6.4.1/3, repealed from 1 January 2026) and lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65 (art. 33, art. 12.3.8, without text from 1 July 2025), after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108). This record keeps its text and history and is no longer current."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four independently amendable rules inserted by arts. 14, 15, 17 and 33 of the decree of 4 February 2022 into four Energiebesluit articles for different premiums, two of which are no longer in force (art. 6.4.1/3 repealed from 1 January 2026; art. 12.3.8 without text from 1 July 2025); blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found them joined and stated as current. Original meaning and history are kept unchanged.","successorIds":["lk-c984fa50-667c-4e0b-946f-f8813a9f7a06","lk-7bfcc303-f178-4180-a70f-15952a771642","lk-3205b8e3-ba93-4481-8f71-c3b66795f4b1","lk-8cc55382-ed46-4bc0-a5b5-aef4c7a79f65"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01)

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

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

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

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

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

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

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

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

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

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-539fb210-c6d8-4956-a3f0-921d3d10f745, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-residential-renovation-obligation p-dd45628cdc4da693260935df (context by lk-489c04b5-e517-4cd7-a846-e29697b65566)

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

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (cited by lk-489c04b5-e517-4cd7-a846-e29697b65566)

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

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (context by lk-489c04b5-e517-4cd7-a846-e29697b65566)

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

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (context by lk-489c04b5-e517-4cd7-a846-e29697b65566)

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

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (cited by lk-489c04b5-e517-4cd7-a846-e29697b65566)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-489c04b5-e517-4cd7-a846-e29697b65566)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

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

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2286f920123cdf9e84c80d17 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
[Afdeling II. Renovatieverplichting voor residentiële gebouwen (ing. BVR 8 juli 2022, art. 58, I: 1 september 2022)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-97b8ed07513f240381bd16ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.4. ( 01/09/2026 - ... )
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

### flemish-energy-decree-2010-codex-2027-01-07 p-b4fb9bcddce4c29428722c59 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.5. ( 01/09/2026 - ... )
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-residential-renovation-obligation p-2bba655b0097d1c45c42cadb (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwen
Sinds 1 januari 2023 geldt de renovatieverplichting voor residentiële gebouwen, dus voor eengezinswoningen en appartementen.
Alle woningen en appartementen die vanaf 2023 zijn aangekocht met label E of F, moeten verplicht gerenoveerd worden naar label D of beter, binnen een bepaald aantal jaren na aankoop (of andere overdracht).
Aangekondigde wijzigingen van renovatieverplichting
In het Vlaamse regeerakkoord 2024-2029 zijn de onderstaande wijzigingen aangekondigd.
De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028) wordt afgeschaft.
De termijn voor de uitvoering van de werkzaamheden om aan de renovatieplicht te voldoen en de termijn om de bewijsstukken bij Ingrijpende Energetische Renovaties (IER) aan te leveren, wordt verhoogd naar 6 jaar (in plaats van 5 jaar). Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar. Deze maatregel werd al finaal goedgekeurd op 12/12/2025.
Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt.
Voor wie?
Nieuwe eigenaars van energieverslindende woongebouwen (met een EPC-label E of F) worden verplicht om binnen de 6 jaar na aankoop (of andere overdracht (open definitie) ) of na vestigen van erfpacht of opstalrecht, de woning grondig energetisch te renoveren tot minimaal EPC-label D. Dit moet bewezen worden met een nieuw EPC.
De renovatieplicht geldt:
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, zoals een aankoop, schenking, …
bij het vestigen van een opstalrecht of het vestigen van een erfpacht
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een residentiële bestemming, dan geldt de renovatieverplichting voor residentiële gebouwen. Het maakt niet uit wat de latere plannen zijn met de woning of appartement.
per akte. Koopt u nu een woning, dan moet u binnen de 6 jaar een bepaald EPC-label halen. Als u deze woning verkoopt binnen deze termijn, moet de nieuwe koper binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
voor een wooneenheid, niet voor een volledig appartementsgebouw, en niet voor collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen).
Voor collectieve woongebouwen. Ook studentenhuizen en kamerwoningen met gemeenschappelijke voorzieningen vallen onder de renovatieverplichting voor residentiële gebouwen. Gemeenschappelijke voorzieningen zijn bijvoorbeeld een gedeelde keuken of badkamer.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verleden werd op 1 februari 2024 dan moet voor 1 februari 2030 aan de verplichting voldaan zijn. (Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar..)
Langetermijnpad na 2024?
```

### flemish-residential-renovation-obligation p-0839ea832fcea1d7cb933ae0 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae, lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
Aangekondigde wijzigingen van de renovatieplicht
In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft.
Langetermijnpad
Label D is een eerste tussenstap.
Stel dat u in 2023 een woning koopt met label F. U bent verplicht om deze te renoveren tot label D binnen de vijf jaar (2028). Als u de woning (met label D) opnieuw verkoopt in 2030, dan zal de nieuwe eigenaar opnieuw moeten renoveren, nu tot minstens label C of beter. Renoveer dus bij voorkeur nu al tot label A. Zo bent u nu al klaar voor de toekomst.
Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045.
Gepland langetermijnpad en te behalen label binnen de 6 jaar na aankoop, bij aankoop vanaf:
Stap 1/12028
voor woningen: label C
voor appartementen: label C
Stap 1/12035
voor woningen: label B
voor appartementen: label C
Stap 1/12040
voor woningen: label A
voor appartementen: label B
Stap 1/12045
voor woningen: label A
voor appartementen: label A
Schema van het langetermijnpad voor eengezinswoningen
```

### flemish-residential-renovation-obligation p-b72bf2cd0ac65920ce121f8f (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae, lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
Schema van het langetermijnpad voor appartementen
Nieuwe energienorm vanaf 2030
Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie van uw woning:
Premies en fiscale steun voor energetische renovaties
Premies en fiscale steun voor energetische renovatiesPremies en fiscale steun voor energetische renovaties
Mijn VerbouwPremie, EPC-labelpremie,...
Vermindering van de onroerende voorheffing, btw-tarief van 6%,...
Lenen voor een woning
Lenen voor een woningLenen voor een woning
Mijn VerbouwLening, Renovatiekrediet met rentesubsidie
Sociale en goedkope leningen
Een EPC laten opstellen
Een energiedeskundige type A kan een label berekenen en een EPC opmaken. Zoek een energiedeskundige in uw buurt, via de energiekaart.
In afwachting kunt u zelf testen hoe goed uw woning scoort, via de online toepassing ‘Test uw EPC’.
Waar kan ik mijn nieuw EPC indienen en melden dat ik voldoe aan de renovatieverplichting?
Het is niet nodig om dit EPC expliciet aan te melden. Wanneer een energiedeskundige het nieuwe EPC indient, komt dit EPC automatisch terecht in de energieprestatiedatabank van het Vlaams Energie- en Klimaatagentschap (VEKA), waar VEKA dit EPC kan raadplegen.
In welk geval geldt de renovatieverplichting?
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
```

### flemish-energy-decree-2010 p-dcd8987b16a1590b828e8b33 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9.
```

### flemish-energy-decree-2010 p-59037c7db77b41b2e0fd59ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-f10201bb899e21e460807169 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Berekeningswijze onrendabele top voor warmtekrachtkoppeling voor projecten met startdatum vanaf 1 januari 2013 die vallen in de representatieve projectcategorieën
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context by lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (cited by lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7)

```text
u bezit een niet-residentieel gebouw van 1800 m²: voor 1 januari 2025 moet u een EPC NR laten opmaken (algemene verplichting tot het hebben van een EPC NR). Tenzij het gebouw wordt gesloopt en er een sloopvergunning werd verleend. In dat geval moet u geen EPC NR laten opmaken.
u verkoopt in 2026 een niet-residentieel gebouw van 600 m²: uw gebouw beschikt al over een EPC NR (algemene verplichting voor het hebben van een EPC NR).
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting. Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie:
Subsidies aan ondernemingen voor energiebesparende maatregelen
Subsidies aan ondernemingen voor energiebesparende maatregelenSubsidies aan ondernemingen voor energiebesparende maatregelen
Overzicht van de financiële steun voor de energetische renovatie van een niet-residentieel gebouw
Situaties waarvoor de renovatieverplichting geldt
De renovatieverplichting geldt:
voor elke niet-residentiële gebouweenheid (open definitie) die vanaf 1 januari 2022 wordt overgedragen,
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom (zoals een aankoop, of andere overdracht (open definitie) ).
bij het vestigen van een opstalrecht of erfpacht op alle gebouweenheden met een niet-residentiële bestemming.
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een niet-residentiële bestemming, dan geldt de renovatieverplichting voor niet-residentiële gebouwen. Hoe de gebouweenheid na verkoop zal worden gebruikt, of welke functie de eenheid daarna zal krijgen, speelt geen rol.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn.
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
Type overdracht Renovatie-
verplichting? Toelichting
Notariële akten met declaratieve werking Renovatie-
```

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (cited by lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7)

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

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (context by lk-569426d0-fbf2-41a5-bfa5-f1666a09e5e7)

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

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (cited by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-c984fa50-667c-4e0b-946f-f8813a9f7a06, lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (cited by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-c984fa50-667c-4e0b-946f-f8813a9f7a06, lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (context by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-7bfcc303-f178-4180-a70f-15952a771642, lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-residential-renovation-obligation p-5bada4b7a72658ea28c8fb03 (context by lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae, lk-b3e10850-1e86-4507-9592-ef5c529acf85)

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

### flemish-housing-codex-decree-2020-07-17 p-6dcdf3bb004b6f5df79688c2 (context by lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
§3. Voor een nieuwe gemeente is het bindend sociaal objectief, vermeld in artikel 2.27, vanaf de samenvoegingsdatum gelijk aan de som van de bindende sociale objectieven van de samengevoegde gemeenten, inclusief de specifieke inhaalbeweging, vermeld in artikel 2.32, die in voorkomend geval aan een of meer van de samengevoegde gemeenten is opgelegd.
Een vrijstelling of vermindering van de specifieke inhaalbeweging, vermeld in artikel 2.32, die voor de samenvoegingsdatum is toegekend aan een of meer van de samengevoegde gemeenten, blijft behouden.
```

### flemish-housing-codex-decree-2020-07-17 p-1b64f0318bac36632bc802ff (cited by lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
§1. Elke woning moet op de volgende vlakken voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, die door de Vlaamse Regering nader bepaald worden:
1° de oppervlakte van de woongedeelten, rekening houdend met het type van woning en de functie van het woongedeelte;
2° de sanitaire voorzieningen, vooral de aanwezigheid van een goed functionerend toilet in of aansluitend bij de woning en een wasgelegenheid met stromend water, beide aangesloten op een afvoerkanaal zonder geurhinder;
3° de winddichtheid, de thermische isolatie en de verwarmingsmogelijkheden, vooral de aanwezigheid van voldoende veilige verwarmingsmiddelen om de woongedeelten met een woonfunctie tot een normale temperatuur te kunnen verwarmen en, indien nodig, te kunnen koelen tegen redelijke energiekosten of de mogelijkheid om die middelen op een veilige manier aan te sluiten;
4° de ventilatie-, verluchtings- en verlichtingsmogelijkheden, waarbij de verlichtingsmogelijkheid van de woongedeelten wordt vastgesteld in relatie tot de functie, de ligging en de vloeroppervlakte ervan, en de ventilatie- en verluchtingsmogelijkheid in relatie tot de functie en de ligging van het woongedeelte en tot de aanwezigheid van kook-, verwarmings- of warmwaterinstallaties die verbrandingsgassen produceren;
5° de aanwezigheid van voldoende en veilige elektrische installaties voor de verlichting van de woning en voor het veilige gebruik van elektrische apparaten;
6° de gasinstallaties, waarbij zowel de toestellen als de plaatsing en de aansluiting ervan de nodige veiligheidsgaranties bieden;
7° de stabiliteit en de bouwfysica met betrekking tot de fundering, de daken, de buiten-en binnenmuren, de draagvloeren en het timmerwerk;
8° de toegankelijkheid en het respect voor de persoonlijke levenssfeer;
9° de minimale energetische prestaties;
10° de aanwezigheid van drinkbaar water.
Elke woning moet voldoen aan de vereisten van brandveiligheid, met inbegrip van de specifieke en aanvullende veiligheidsnormen die de Vlaamse Regering vaststelt. Een woning moet uitgerust zijn met één of meer rookmelders geplaatst op de wijze bepaald door de Vlaamse Regering of moet beschikken over een branddetectiesysteem dat gekeurd en gecertificeerd is door een daartoe erkend organisme.
Bij de nadere bepaling van de vereisten, vermeld in het eerste lid, en de vaststelling van de specifieke en aanvullende veiligheidsnormen, vermeld in het tweede lid, hanteert de Vlaamse Regering een of meer lijsten van mogelijke gebreken die onderverdeeld zijn in de volgende drie categorieën:
1° gebreken van categorie I: kleine gebreken die de levensomstandigheden van de bewoners negatief beïnvloeden of die potentieel kunnen uitgroeien tot ernstige gebreken;
2° gebreken van categorie II: ernstige gebreken die de levensomstandigheden van de bewoners negatief beïnvloeden maar die geen direct gevaar vormen voor hun veiligheid of gezondheid, waardoor de woning niet in aanmerking zou komen voor bewoning;
3° gebreken van categorie III: ernstige gebreken die mensonwaardige levensomstandigheden veroorzaken of die een direct gevaar vormen voor de veiligheid of de gezondheid van de bewoners, waardoor de woning niet in aanmerking komt voor bewoning.
De omvang van de woning moet minstens beantwoorden aan de woningbezetting. De Vlaamse Regering stelt de normen voor de vereiste minimale omvang van de woning vast in relatie tot de gezinssamenstelling.
```

### flemish-housing-codex-decree-2020-07-17 p-f836da164f9fd78601631ba5 (context by lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
§2. Met behoud van de toepassing van paragraaf 1 stelt de Vlaamse Regering aanvullende vereisten en normen vast voor kamers. De bepalingen van dit boek zijn van toepassing op de kamers.
```

### flemish-housing-codex-decree-2020-07-17 p-168c7aad89765149216a2979 (cited by lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
§3. De Vlaamse Regering houdt rekening met specifieke woonvormen en met de situatie van woonwagenbewoners en andere kwetsbare bewonersgroepen en kan het toepassingsgebied van de paragrafen 1 en 2 uitbreiden tot roerende woonwagens.
De Vlaamse Regering kan voor de tijdelijke huisvesting van gezinnen of alleenstaanden die dakloos zijn of dreigen te worden en voor de huisvesting van bewoners van sociale huurwoningen, die tijdelijk ontruimd moeten worden voor renovatiewerkzaamheden, beperkte afwijkingen toestaan van de vereisten en normen die ze vaststelt met toepassing van paragraaf 1 of 2. De Vlaamse Regering bepaalt de aard van die afwijkingen. Ze bepaalt ook een termijn, die niet langer mag zijn dan zes maanden, waarbinnen die afwijkingen gelden.
Onder de voorwaarden die de Vlaamse Regering bepaalt, kan de Vlaamse Regering voor een woning die een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, een gemotiveerde afwijking toestaan van de vereisten en normen met betrekking tot de minimale energetische prestaties, vermeld in paragraaf 1, eerste lid, 9°. De Vlaamse Regering bepaalt de aard van die afwijkingen.
Tenzij de Vlaamse Regering anders bepaalt zijn artikel 3.4, 3.6, 3.7, 3.8 en 3.9 niet van toepassing als de uitvoering van het eerste of het tweede lid aanleiding geeft tot specifieke of afwijkende vereisten of normen.
```

### flemish-housing-codex-decree-2020-07-17 p-6533cc508f485300f216e642 (context by lk-b3e10850-1e86-4507-9592-ef5c529acf85)

```text
Als een initiatiefnemer als vermeld in artikel 4.13 zakelijke rechten afstaat op een sociale huurwoning, herinvesteert hij de venale waarde van de sociale huurwoning in de sociale huisvestingssector. Als hij een sociale huurwoning, met uitzondering van de ingehuurde woningen, niet meer verhuurt conform boek 6, herinvesteert hij de venale waarde van de sociale huurwoning in de sociale huisvestingssector, tenzij hij de sociale huurwoning niet meer ver-huurt wegens renovatie of sloop of als de sociale huurwoning wordt verhuurd als betaalbare studentenkamer.
Als een woonmaatschappij of de VMSW zakelijke rechten afstaat op een betaalbare studentenkamer of een geconventioneerde huurwoning, herin-vesteert de woonmaatschappij of de VMSW de venale waarde van de betaal-bare studentenkamer of de geconventioneerde huurwoning in de sociale huisvestingssector. Als een woonmaatschappij of de VMSW een betaalbare studentenkamer of een geconventioneerde huurwoning niet meer verhuurt volgens dit decreet, herinvesteert ze de venale waarde van de betaalbare studentenkamer of de geconventioneerde huurwoning in de sociale huisves-tingssector, tenzij ze de betaalbare studentenkamer of de geconventioneer-de huurwoning niet meer verhuurt wegens renovatie of sloop of tenzij ze de betaalbare studentenkamer of de geconventioneerde huurwoning verhuurt conform boek 6.
De initiatiefnemer, vermeld in het eerste lid, komt de herinvesteringsverplichting, vermeld in het eerste lid, na binnen een termijn van maximaal vijf jaar vanaf de dag waarop hij de sociale huurwoning niet langer verhuurt volgens de bepalingen van boek 6. Een woonmaatschappij of de VMSW komt de herinvesteringsverplichting, vermeld in het tweede lid, na binnen een termijn van maximaal vijf jaar vanaf de dag waarop de woonmaatschappij of de VMSW de geconventioneerde huurwoning of de betaalbare studentenkamer niet langer verhuurt volgens dit decreet. De Vlaamse Regering bepaalt de wijze waarop aan de herinvesteringsverplichting wordt voldaan.
De initiatiefnemer die beslist om een sociale huurwoning die gefinancierd is met subsidies of gesubsidieerde leningen niet langer te verhuren volgens de bepalingen van boek 6, op een ogenblik dat de verbintenissentermijn nog niet is verstreken, is, in afwijking van de geldende subsidieregelingen, niet gehouden tot terugbetaling van de subsidies die werden verleend voor die woning als aan de herinvesteringsverplichting, vermeld in het eerste lid, is voldaan. De woonmaatschappij die beslist om een betaalbare studentenkamer die gefinancierd is met subsidies of gesubsidieerde leningen niet langer te verhuren volgens dit decreet, op een ogenblik dat de verbintenissentermijn nog niet is verstreken, is, in afwijking van de geldende subsidieregelingen, niet gehouden tot terugbetaling van de subsidies die werden verleend voor die studentenkamer als aan de herinvesteringsverplichting, vermeld in het tweede lid, is voldaan. De Vlaamse Regering bepaalt de wijze waarop de initiatiefnemer aantoont dat aan de herinvesteringsverplichting, vermeld in het eerste en tweede lid, is voldaan teneinde niet tot terugbetaling van de subsidie te zijn gehouden.
Tegen de oplegging van een administratieve geldboete overeenkomstig artikel 4.89 en 4.90 wegens de niet-naleving van de herinvesteringsverplichting, staat beroep open op de wijze door de Vlaamse Regering bepaald, binnen een termijn van dertig dagen na kennisgeving door de toezichthouder.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06, lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2ede9f1f7c2dd305722d99ff (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
Artikel 6.4.1/1/4. ( 01/01/2026 - ... )
```

### flemish-energy-decree-2010-codex-2027-01-07 p-30158154461be38e14223f34 (cited by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-ac55ea6b76eaaa0d60342e72 (context by lk-c984fa50-667c-4e0b-946f-f8813a9f7a06)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2c4b16bdbb1d0b19149b207 (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:
"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-21339a0f505b75968765ccb6 (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 32. In artikel 12.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "artikel 6.4.1/1, eerste lid, 1°, artikel 6.4.1/1/2, artikel 6.4.1/4, artikel 6.4.1/5, § 1, 1° " vervangen door de zinsnede "artikel 6.4.1/1 en artikel 6.4.1/5".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-98d317152e7839fe62291aa9 (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:
"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f5ed7b4cbfc92756f8c29b4 (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 34. Aan titel XII, hoofdstuk III van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, wordt een artikel 12.3.27 toegevoegd, dat luidt als volgt:
"Art. 12.3.27. In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen hoger is dan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 3°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, van de Vlaamse Codex Wonen van 2021, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.
In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 2°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.".
Hoofdstuk 3. - Wijzigingen van het Besluit Vlaamse Codex Wonen van 2021
```

