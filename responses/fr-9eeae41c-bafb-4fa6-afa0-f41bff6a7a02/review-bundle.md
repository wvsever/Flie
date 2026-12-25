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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-9feb0418-2635-4896-965a-944630c62943

- inputSha256: `e99047b20d9fe15a3dfdcbc81b05b03f1504601ffc539e7102dc2467c15664c7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-1995/p-38e747cdd88a032a0754061f (cited), flemish-vlarem-ii-1995/p-3b4ff4bb309230fb60244dbf (context), flemish-vlarem-ii-1995/p-ec755265b95d8210434dc9a2 (context), flemish-vlarem-ii-1995/p-ffe9be45f2f62c8b7147f165 (cited), flemish-vlarem-ii-1995/p-a334472ec31e9aea66d0eefe (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9feb0418-2635-4896-965a-944630c62943","kind":"obligation","title":"VLAREM II art. 5.17.4.3.10, § 3 (stores of dangerous liquids in above-ground containers, subsection 5.17.4.3 of section 5.17.4, rubric 17; version from 1 June 2015): the collection systems and collection pits are emptied regularly and at least after each incident, and the resulting waste stream is removed in an appropriate way","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38e747cdd88a032a0754061f","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffe9be45f2f62c8b7147f165","versionStart":"2015-06-01","quote":"§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous liquids under section 5.17.4 of VLAREM II (installations of rubric 17 in so far as they concern dangerous solids or liquids), subsection 5.17.4.3 (storage of dangerous liquids in above-ground containers, 'bovengrondse houders', per the heading of that subsection).","evidenceIds":["e1","e3","e6"]},"action":{"text":"Empties the collection systems and collection pits and removes the resulting waste stream in an appropriate way.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids; for liquid fuels only hazard pictogram GHS02 counts (art. 5.17.4.1.2, § 1).","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to these rules (art. 5.17.4.1.2, § 2; the second subparagraph brings back stores in ports, along quays or in rail yards intended for regular short-term storage, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4).","evidenceIds":["e4"]}],"timing":[{"text":"Regularly and at least after each incident ('calamiteit'); the text sets no fixed interval. Article version recorded as in force from 1 June 2015.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.17.4.1.1, 5.17.4.1.2, 5.17.4.3.10 and 5.17.4.3.11 in the versions from 1 June 2015 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","How the waste stream is 'removed appropriately' is governed by waste law (VLAREMA), not read here.","For Flie: spill-response materials and the rainwater check fit an office-defined checklist for a depot store, and a spill could be logged as an incident with photos; Flie does not report to authorities and does not claim compliance.","LR5 improvement 2026-12-23: split from the compound record lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined separately amendable duties of arts. 5.17.4.3.10 and 5.17.4.3.11 with different triggers; this record states art. 5.17.4.3.10, § 3 (emptying collection systems and pits, removal of the waste stream). Quotations re-checked against the archived Codex text; the scope article 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2 are added. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b (package lp-a537b261eb8ca02ef7184274), the title and actor now state that subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground containers, quoting the subsection heading from the archived Codex table of contents (replaced by BVR 16 May 2014, art. 271, from 1 June 2015); underground containers fall under subsection 5.17.4.2, which this record does not state. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6","evidenceIds":["e1"],"note":"Atomic successor of the compound record on spills, leaking containers and rainwater in bunds; the heading quoted is the article this record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.17.4.3.10 and of the scope articles 5.17.4.1.1 and 5.17.4.1.2. For storage that already existed on 1 June 2015, stricter rules from the adaptation to the CLP Regulation applied only from 1 June 2016 (Art. 3.2.3.3, which defers this article no further); that date has passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a

- inputSha256: `32982030ae7706d843ebd98cd1c13a7e000445836008971200639321e4d79bd9`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-a3fc27905581241658773ed6 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (cited), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (context), flemish-vlarem-ii-1995/p-f48cca7c15521c8166f515db (context), flemish-vlarem-ii-1995/p-fe0fd895257e91c08353b0a7 (cited), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 2 and art. 5.17.4.2.11 § 3 (underground tanks, versions from 1 January 2025): the distance and prohibition rules and the provisions of the section ('deze afdeling': afdeling 5.6.1 'Brandbare vloeistoffen' for art. 5.6.1.2.11, afdeling 5.17.4 'Gevaarlijke vaste stoffen en vloeistoffen' for art. 5.17.4.2.11, each including its general provisions and not only the underground-tank subsection) on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks; on replacement of an existing tank the new tank meets all requirements of VLAREM II except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption does not cover the inspection and retrofit duties of the same articles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b93a1b4e6a5e09a58472443","quote":"[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe0fd895257e91c08353b0a7","quote":"[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]"}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e4"]},"action":{"text":"Is not bound, for the existing tank, its pipes and filling point, by the distance and prohibition rules or by the provisions of the section (afdeling 5.6.1 or afdeling 5.17.4) on the construction and installation method of the tanks, the pipes and the filling point.","evidenceIds":["e3","e4","e7","e8"]},"conditions":[{"text":"The tank is an existing tank under art. 5.6.1.2.11 § 1 or art. 5.17.4.2.11 §§ 1-2.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all requirements of the decree, except the separation distances.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","The exemption reaches only the rules it names; the first general inspection, corrosivity investigation and periodic inspections (lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1) and the retrofit duties (lk-b380981e-24ca-42cd-a683-95e77faaf170) of the same articles still apply. 'Deze afdeling' is the section: the archived table of contents places subsection 5.6.1.2 (underground tanks) with the general provisions of subsection 5.6.1.1 in afdeling 5.6.1, and subsection 5.17.4.2 with subsection 5.17.4.1 (general provisions) and the further subsections in afdeling 5.17.4 (e7, e8). Which particular provisions of the section count as 'constructie- en installatiewijze' rules was not settled for each article; see for example lk-d902d2a4-18d7-410d-9e14-4136b50172b3 for an open question of that kind.","For a renovation or tank-replacement job the replacement rule matters most: the new tank loses the existing-tank exemption except for separation distances. Flie must not decide that a tank is exempt.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the exemption, with the replacement rule as its exception. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found that the title and action narrowed 'de bepalingen van deze afdeling' to the subsection; the exemption is now stated for the provisions of the section (afdeling 5.6.1 or 5.17.4) on the construction and installation method, citing the section headings, with the choice of provisions left open. The currency limitation relies on the Codex consolidation of 13 December 2026.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: exemption of existing tanks (art. 5.6.1.2.11 § 2, art. 5.17.4.2.11 § 3) with the replacement rule."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e4"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.2.11 and 5.17.4.2.11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33

- inputSha256: `0fda9ef424737f5ae554ce9cb6aae2564aebb791c21f18162655a3f07ceed870`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-cd775e2d40ac5f12f7873719 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33","kind":"threshold","title":"VLAREM II art. 4.4.1.2, c) (classified installations in air protection zones): solid fuel for heating buildings contains at most 1 % volatile sulphur by weight","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-13f7484cf3f6215e8987e104","versionId":"1533300","versionStart":"2026-12-12","quote":"18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Use only solid fuel with a volatile sulphur content of at most 1 % by weight for heating buildings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Volatile sulphur content of solid fuel: at most 1 % of the weight (inclusive maximum).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5 and lk-15694e69-38aa-4299-8663-5f19ae70dda4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, c) (volatile sulphur in solid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e6","e1","e2","e4"],"note":"Latest start among the parts the record relies on: the definitions of the two kinds of protection zone in Art. 1.1.2, to which the article refers, stand in their version from 12 December 2026. The Codex Vlaanderen prints Art. 4.4.1.2 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown. Point c) carries no amendment marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3edc23f-a238-48a3-b443-c1401d6b50d0

- inputSha256: `d30d3e26e82b2f9c24cf8349be0cf51e66355d501901fc8b608cf2fcecf53a7d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-061a0a8b3fd04ab5cbc503bd (context), flemish-vlarem-ii-1995/p-12548694554a6a0203773dc2 (cited), flemish-vlarem-ii-1995/p-23386106e0f0cc2853da3a09 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-fd7efc008c92269b43c83f4e (cited), flemish-vlarem-ii-1995/p-2d1d945ea91b3d722920d6c6 (context), flemish-vlarem-ii-1995/p-7fee16b7c346aa40fb9700a1 (cited), flemish-vlarem-ii-1995/p-02f5f820a381c674a945dcb5 (cited), flemish-vlarem-ii-1995/p-95e7c74af17d16f6cf8717ee (context), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-industrial-emissions-decree-2026-10-01/p-e2b25f379206eec8a326a4d8 (context), flemish-industrial-emissions-decree-2026-10-01/p-9332b6af6f9139321ec42519 (cited), flemish-industrial-emissions-decree-2026-10-01/p-b3e936b5fc9f0f1828355e78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3edc23f-a238-48a3-b443-c1401d6b50d0","kind":"prohibition","title":"VLAREM II art. 5.30.4.2: concrete plants and concrete-product installations of the first class (rubrics 30.2.1° c) and 30.3 c), above 200 kW) may not discharge wastewater from the production process, unless the environmental permit expressly allows it for a temporary installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12548694554a6a0203773dc2","versionStart":"2012-03-31","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubrieken 30.2.1°, c), en 30.3, c), van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd7efc008c92269b43c83f4e","versionStart":"2017-02-23","quote":"Het is verboden om afvalwater, afkomstig van het productieproces, te lozen, tenzij dit voor tijdelijke inrichtingen uitdrukkelijk wordt vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02f5f820a381c674a945dcb5","versionStart":"2026-11-03","quote":"30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:\na) | 5 kW tot en met 10 kW | 3\nb) | meer dan 10 kW tot en met 200 kW | 2 | T | N\nc) | meer dan 200 kW | 1 | T | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fee16b7c346aa40fb9700a1","versionStart":"2026-11-03","quote":"1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12548694554a6a0203773dc2","versionStart":"2012-03-31","quote":"Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen van deze afdeling vanaf 1 januari 2015."},{"id":"e6","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-9332b6af6f9139321ec42519","quote":"rubriek 30.2 wordt vervangen door wat volgt:\n\"\n30.2. de productie van:\n1° voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:\na)5 kW tot en met 10 kW 3\nb)meer dan 10 kW tot en met 200 kW 2 O\nc)meer dan 200 kW 1 B M2 O"}],"actor":{"text":"Operator of a mortar or concrete plant or of an installation producing concrete or similar products, classified in rubric 30.3 c) or 30.2.1° c), including a temporary plant set up for a large construction or road project.","evidenceIds":["e1","e3","e4","e6"]},"action":{"text":"Do not discharge wastewater from the production process.","evidenceIds":["e2"]},"conditions":[{"text":"The installation falls under rubric 30.2.1° c) or 30.3 c) (first class, more than 200 kW installed total motive power).","evidenceIds":["e1","e3","e4","e6"]}],"exceptions":[{"text":"A discharge is allowed for a temporary installation only when the environmental permit expressly states it.","evidenceIds":["e2"]}],"timing":[{"text":"For installations permitted before 1 January 2012 the section applied from 1 January 2015.","evidenceIds":["e5"]}],"quantities":[{"text":"Rubric 30.3: 5-10 kW class 3, more than 10 kW to 200 kW class 2, more than 200 kW class 1; only the class 1 band is in scope of this section.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","Concrete and mortar mixers on a construction site are outside chapter 5.30 under art. 5.30.0.1 § 2, 3°; the line between a 'mixer' and a 'plant' was not researched. Smaller plants (class 2 and 3) are not covered by this article; other discharge rules (chapter 4.2, annex 5.3.2) were not read.","The rubric rows are quoted from the classification list as extracted (passages labelled mechanically 'Art. 5.59.1.2').","Rubric 30.2 was replaced by the Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026), art. 41, 144°; evidence e6 quotes the replacement. Its 30.2, 1° wording and bands (class 1 above 200 kW) match the archived Codex rows quoted in e4 apart from table layout and a colon after 'de productie van'; the replacement adds 30.2, 4° (magnesium oxide), which the archive also shows. The decree does not amend rubric 30.3 or arts. 5.30.4.1-5.30.4.2. It also removed column 7 'jaarverslag', so the VLAREBO column is now column 7. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-industrial-emissions-decree-2026-10-01 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e2","e5"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubrics 30.2 and 30.3), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.30.4.2 stands in the archived Codex Vlaanderen in its version from 23 February 2017, so for the main rule the date is later than strictly necessary. For installations permitted before 1 January 2012 the section applied from 1 January 2015, which is earlier. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4b54a91-956c-4319-a413-b105d73b75c4

- inputSha256: `1bba9c34cfb4e463f29a2dab20eef9d0eb9071548acc3445d4fe389bb566e309`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3074215f617b90ae0bdd7641 (context), flemish-vlarem-ii-1995/p-e189e1e9e5f391b78cd6a01d (cited), flemish-vlarem-ii-1995/p-89f7035e1410b6e3a3ecc445 (cited), flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b54a91-956c-4319-a413-b105d73b75c4","kind":"obligation","title":"VLAREM II art. 5.16.4.4.9 (LPG refuelling stations, checks): the station may not be put into service before the operator holds a report from an environmental expert in the discipline pressure equipment or gas and dangerous-substance containers showing that it meets VLAREM II; the check is renewed at least every five years and after every important modification of the installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station (section 5.16.4, subrubric 16.4).","evidenceIds":["e1","e5"]},"action":{"text":"Obtain, before commissioning, a report of a recognised environmental expert (discipline pressure equipment, or containers for gases or dangerous substances) showing compliance; have the compliance check renewed periodically and after important modifications.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The expert bases the report on own examinations or on relevant certificates drawn up by an expert that the operator can produce.","evidenceIds":["e2"]},{"text":"Scope: section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1), and subsection 5.16.4.4 sets conditions for the non-household filling of portable containers and the refuelling of motor vehicles with LPG (art. 5.16.4.4.0, opening words).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"For refuelling motor vehicles that stay within the company and are refuelled with LPG on site, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, which includes this article (art. 5.16.4.4.0, 6°). The derogation exists only as far as the permit imposes it.","evidenceIds":["e7"]}],"timing":[{"text":"Before the station is put into service.","evidenceIds":["e1"]},{"text":"Renewed at least every five years.","evidenceIds":["e3"]},{"text":"After every important modification of the installations concerned.","evidenceIds":["e4"]}],"quantities":[{"text":"Five-year maximum interval between checks.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.16.4.4.9 and 5.16.4.4.0 (from 1 October 2019) with an open end date and no later or future version (table of contents, p-054c6bfc59de173dcc4aaa1d and p-12b7640fec58a742f7080d15), and its text of both articles is identical to the archived copy quoted here; art. 5.16.4.1.1 is shown without a version date in both copies ('(... - ...)', p-b9250e64cd084b951f8e0775). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","What counts as an 'important modification' is not defined in the passage. Expert recognition rules are in VLAREL (not checked). A company could track these dates for its own station, but the passage does not make the station the company's responsibility unless the company is the operator.","LR5 improvement 2026-12-23: after a blind Opus initial review (claude-w25-rev-a f1, f2 and f3), added the permit derogation for company-internal LPG refuelling of art. 5.16.4.4.0, 6° as an exception and the scope of arts. 5.16.4.1.1 and 5.16.4.4.0 as a condition, with quotations, and updated the force note to the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e3","e6","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.16.4.4.9 and 5.16.4.4.0. The Codex shows no start date for the scope article 5.16.4.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a5850cbb-ad45-44a6-af90-f556432e671d

- inputSha256: `a1ad27aa44bb00638c3f181bc1092817ebb1c116fec2b33609b10460da2f6765`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-642a4a98d289d9215498b0fa (context), flemish-vlarem-ii-1995/p-5a4d8e12a56114b773aeb567 (cited), flemish-vlarem-ii-1995/p-c62cb2d4d53722322bac7b4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5850cbb-ad45-44a6-af90-f556432e671d","kind":"deadline","title":"VLAREM II art. 5.17.4.3.20 §§ 1, 4 and 7 (above-ground storage of dangerous substances, chapter 5.17, version from 23 February 2017): for above-ground tanks of dangerous substances that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date, the distance and prohibition rules, the separation distances and the rules on the construction and installation of the tanks, associated pipes, bund, filling place and filling point do not apply; the first general examination had to be carried out, as far as technically possible, by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside, the tanks staying in use meanwhile and the periodic examinations running from it; by derogation, tanks not part of a tank park had to meet arts. 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 and 5.17.4.3.8 by 1 June 2020 unless the permit says otherwise; § 7 extends the same transitional rules, for the stricter conditions, to tanks permitted under the former rubrics 17.2 or 17.3 that fall in the amended rubrics 17.2 or 17.3, and tanks of § 7 outside a tank park keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.\nVanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."}],"actor":{"text":"Operator of above-ground tanks of dangerous substances that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date (§ 1), or whose storage was permitted under the former rubrics 17.2 or 17.3 and falls in the amended rubrics (§ 7).","evidenceIds":["e1","e5"]},"action":{"text":"The listed distance, prohibition, separation and construction and installation rules do not apply to these tanks; they undergo a first general examination, as far as technically possible, by the dates below, and then the periodic examinations of arts. 5.17.4.3.16 and 5.17.4.3.17.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"§ 7: for above-ground tanks whose storage of dangerous products was permitted on 1 June 2015 (or applied for or notified as a minor change before that date) under rubric 17.2 or 17.3 as it applied before 1 June 2015, that is classified in the amended rubrics 17.2 or 17.3 from that date and is subject to stricter conditions from then, the same transitional rules as for the § 1 tanks apply to those stricter conditions, without prejudice to the special conditions of the permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"§ 4: by derogation from § 1, the § 1 tanks that are not part of a tank park meet arts. 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 and 5.17.4.3.8 by 1 June 2020, unless the permit says otherwise.","evidenceIds":["e4"]},{"text":"§ 7, second sentence: the § 7 tanks that are not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015.","evidenceIds":["e6"]}],"timing":[{"text":"First general examination: by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside; the tanks may stay in use until that examination, and the periodic examinations run from its date.","evidenceIds":["e2","e3"]},{"text":"Listed articles for tanks outside a tank park: by 1 June 2020.","evidenceIds":["e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), which shows the article in the version '23/02/2017 - ...' with no end date; the identity-linked Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10, flemish-vlarem-ii-1995-codex-2026-12-13) show the same wording. Later amendments and the authentic Belgian Official Gazette text were not verified.","Unlike art. 5.6.1.3.18 § 1, art. 5.17.4.3.20 § 1 has no sentence setting a deadline for the other provisions of the chapter; none is stated here. All deadlines lie in the past; the proposition matters for recording which older tank is under the transitional regime. The referenced art. 5.17.4.3.1 has a version from 1 January 2025 in the copy that was not read for this proposition, and the periodic examinations of arts. 5.17.4.3.16 and 5.17.4.3.17 are not stated here.","§§ 2 and 3 (a replacement tank meets all rules of the chapter except the distance and prohibition rules and separation distances; the tanks count as existing tanks under art. 5.17.4.3.19 § 2 when the permit is renewed) and the tank-park observation-well duties of §§ 5-6 were read and are not claimed here. 'Tankenpark' is defined in art. 1.1.2 (read at an earlier review in the version from 3 November 2026; not quoted) as one or more above-ground tanks within one bund with a total capacity above 250 m3.","The parallel transitional article for rubric 6.4 tanks of section 5.6.1 (art. 5.6.1.3.18) is stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc.","LR5 improvement 2026-12-24: split from lk-c298397c-af4b-403b-893c-45e3b019ec27, which joined art. 5.17.4.3.20 with the separately amendable art. 5.6.1.3.18; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. § 7 of this article, not stated in the original record, is added from passage p-5a4d8e12a56114b773aeb567.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c298397c-af4b-403b-893c-45e3b019ec27","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: art. 5.17.4.3.20 §§ 1, 4 and 7 (rubrics 17.2 and 17.3, chapter 5.17)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.17.4.3.20. The deadlines in the article (1 June 2016, 1 June 2018 and 1 June 2020) have passed; the exemptions have no end date in the text. The same transitional rule may have applied in an earlier wording from 1 June 2015. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6750baf-7438-4b82-93de-b90df731c9ab

- inputSha256: `41035aec80bc43f35e3a3677d54c21f4e5820bc51eb84e8faa30578b4b22ac5f`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "3633196b173b79746d486042591695a46ba45b9c71a7565f9f26ebc70436cc1f", "lk-4183d9ab-3497-4013-acc8-fed04e61e406": "d3482ef662e55e8ff0632687541d3ec614cb6b00228ebd029592c0b91eda78f6"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd8809d6ece6341821f83a76 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-275e49bd8df7f0ca815c6177 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6750baf-7438-4b82-93de-b90df731c9ab","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 1° (class 1 installations for building materials and mineral products): no operation wholly or partly in a residential area, a water extraction area or protection zone I, II or III; not for existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:\n1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"waterwingebied\" en \"beschermingszone type I, II en III\": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5bc786d2a6a49d8e08f51174","versionStart":"2026-12-12","quote":"- \"gebied\" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"1) wonen;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e2"]},"action":{"text":"Do not operate the installation if it lies wholly or partly in a residential area (woongebied), a water extraction area (waterwingebied) or protection zone I, II or III.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e2"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"'Waterwingebied' and 'beschermingszone type I, II en III' are the areas and zones delimited under the groundwater decree of 24 January 1984 (art. 1.1.2).","evidenceIds":["e4"]},{"text":"Residential area ('woongebied'): art. 1.1.2 defines 'gebied', unless specified otherwise, as an area of the regional plans, of the general or special land-use plans, of a designation category such as 'wonen' in a spatial implementation plan, or of a valid subdivision permit. It equates the areas of those later plans and permits with the corresponding regional-plan areas.","evidenceIds":["e15","e16","e17","e18"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e5","e6"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e7"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e9","e10"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e11","e12","e13","e14"]},{"text":"The Flemish minister may allow an individual deviation from the environmental conditions of VLAREM II by a reasoned decision (art. 1.2.2.1 § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e19","e20"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from the spatial plans and subdivision permits that art. 1.1.2 ('gebied') refers to; these were not read. For a spatial implementation plan without a designation category, art. 1.1.2 looks at a comparable main use, but its equation clause does not name that case.","VLAREM II, as archived, does not define 'inplantingsregels'. That this prohibition is a siting rule is a reading of its content (it depends only on the location of the installation), not a statement of the text. The conditions for an individual deviation (arts. 1.2.2.1 to 1.2.2ter.3) are not worked out here.","The 100 m distance rule is the separate record lk-2459b341-61ec-4221-8c61-a9434a0eebd4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; locations named, § 2 exception, chapter exclusions and zone definition added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): exceptions for acquired rights to operate and changes (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2) and for individual deviations (art. 1.2.2.1), and the definition of areas (art. 1.1.2) added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e1"],"note":"Atomic successor: art. 5.30.0.2 § 1, 1° (location)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e7"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."},{"type":"DEPENDS_ON","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e9","e10"],"note":"The siting exemption for new installations with an acquired right to operate (art. 3.1.1 § 5) is stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e4","e6","e15","e16","e1","e3","e5","e8"],"note":"Latest start among the parts the record relies on: the definitions quoted from Art. 1.1.2 stand in their version from 12 December 2026. The Codex Vlaanderen prints Art. 5.30.0.2 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown. The scope and exception articles are quoted in versions from 31 March 2012 and 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1

- inputSha256: `1c111d61b8b8d379229b608420f1d955bbeb98fe4417581a33399d47a209f190`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (context), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1","kind":"obligation","title":"VLAREM II, annex 5.28, chapter I, § 4: penetrations of pipes and treatment devices through manure cellars and stores for other liquid fertilisers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"geen lekken kunnen optreden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of a slurry store in an installation of subrubric 28.2, or of a store for other liquid fertilisers under art. 5.28.4.3.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Has penetrations of pipes and of devices for treating the fertiliser through the construction made according to § 4 of chapter I of annex 5.28.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"No leaks can occur.","evidenceIds":["e6","e7"]},{"text":"The parts that pass through can always be mounted and removed.","evidenceIds":["e6","e8"]}],"exceptions":[{"text":"Parts need not be removable if their expected life is at least that of the store.","evidenceIds":["e8"]},{"text":"Other materials and designs are possible if an expert study shows that they are sound.","evidenceIds":["e9"]},{"text":"Section 5.28.2 does not apply to manure stores attached to an installation of subrubrics 9.3 to 9.8.","evidenceIds":["e10"]}],"timing":[{"text":"The quoted version of the annex is dated from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The annex binds through art. 5.28.2.3, § 2, a), and art. 5.28.4.3, § 2, 1°. It places no separate duty on the builder.","Art. 5.28.2.3, § 9, on stores that already existed, was not restated. Check it before applying the annex to an existing store.","Art. 5.9.2.3, § 2, for stores attached to installations of subrubrics 9.3 to 9.8 still refers to the repealed annex 5.9. Whether annex 5.28 binds for those stores is UNKNOWN.","The sentence on other materials and designs stands at the end of § 4. Reading it as covering the whole of chapter I is an interpretation.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-af021c3a-98ca-4855-9ed0-f06dc7252d23; this record states only the penetrations of pipes and devices (§ 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-af021c3a-98ca-4855-9ed0-f06dc7252d23","evidenceIds":["e3"],"note":"Atomic successor: the penetrations of pipes and devices (§ 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e11","e2","e4","e6"],"note":"Annex 5.28 and Arts. 5.28.2.3 and 5.28.4.3 stand in the archived Codex Vlaanderen in their versions from 1 October 2019. For stores of other liquid fertilisers in installations permitted before that date, the last paragraph of Art. 5.28.4.3 § 2 applies the duties only from 1 October 2022; that latest start is used. For slurry stores and newer installations the date is later than strictly necessary, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab06291e-62fb-4c21-a646-8309e070764b

- inputSha256: `1960ebceb5ae184f499aeffc3b769cac902c47b6a644605790e2641455fe4a2a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-25d840d888a8c364ddafb12a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-778907386ee56bb7f3ba5602 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bd9fc0bd814ac47b5978dc66 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab06291e-62fb-4c21-a646-8309e070764b","kind":"prohibition","title":"VLAREM II art. 6.8.1.2, second subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): for fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments, using or holding chlorofluorocarbons and halons for refrigeration installations and heat pumps is prohibited; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-778907386ee56bb7f3ba5602","versionStart":"2022-11-26","quote":"Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e7"}],"actor":{"text":"Persons using or holding chlorofluorocarbons or halons for fixed (stationary) refrigeration installations and heat pumps with fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments (Part 6, section 6.8.1). The prohibition is worded impersonally and names no specific addressee.","evidenceIds":["e1","e2","e4","e6"]},"action":{"text":"Do not use or hold chlorofluorocarbons (CFCs) or halons for refrigeration installations and heat pumps.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e4","e5","e6"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e1","e6","e7"]}],"quantities":[{"text":"Exclusion threshold: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record. The CFC and halon ban for classified installations, with its own exceptions, is stated in lk-afa05220-3ab1-4013-8382-6fa8b1e06d93 (art. 5.16.3.3, § 1).","The other rules of art. 6.8.1.2 are stated separately: the pre-commissioning duty under EN 378 in lk-7f2f0cab-1e65-4283-b610-ae50d6195315 and the application of conditions of art. 5.16.3.3 in lk-d21f2907-e579-4274-b4ee-6bf044251d45. The work reserved to recognised refrigeration technicians under art. 6.8.1.1 is stated in lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.","Regulation (EU) 2024/590 on ozone-depleting substances and Regulation (EU) 2024/573 on fluorinated greenhouse gases were not read for this record; their effect on these installations is not stated here.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): kept only the CFC and halon prohibition of the second subparagraph, with the section scope, the 500 W chapter exclusion and the date on which heat pumps were added; the EN 378 duty and the cross-application of art. 5.16.3.3 went to their own successors.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the CFC and halon prohibition of art. 6.8.1.2, second subparagraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e1","e3","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 6.8.1.2. The Codex marker in the section heading gives the same date for the addition of heat pumps (decree of 24 June 2022, Art. 39). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f

- inputSha256: `eac80f7d093d838209208b1933e21d2598394348e98ca995d2bbfeed9ddb4487`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77b3aa24dec34e26b88c98ba (context), flemish-vlarem-ii-1995/p-76ad92fcc10f787fb4468e36 (cited), flemish-vlarem-ii-1995/p-9f53b3c59d262bad4fa48864 (cited), flemish-vlarem-ii-1995/p-f7c105532d8e8a5d0e18f277 (context), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-0e5178b43d95c59ff10c46f9 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-68597ebd5853327cae86f819 (context), vehicle-technical-royal-decree-1968/p-7a5b60c1ce02d6c60d2255ba (context), vehicle-technical-royal-decree-1968/p-274ab3b9bde924a8e76beabd (cited), vehicle-technical-royal-decree-1968/p-0d19587eef5802e93ec92219 (cited), vehicle-technical-royal-decree-1968/p-dbc2cd715c75827e6747757a (context), vehicle-technical-royal-decree-1968/p-96dc6b82f818c753f9caa6b2 (cited), vehicle-technical-royal-decree-1968/p-da6c081d9d5c596f646cb17b (cited), vehicle-technical-royal-decree-1968/p-825647deb7f308a753b0a035 (context), vehicle-technical-royal-decree-1968/p-013d8cfaf8094f130b682198 (context), vehicle-technical-royal-decree-1968/p-a6ade412b8c1204384053e87 (cited), vehicle-technical-royal-decree-1968/p-3e69f4d66255c71a3b05e1fd (context), vehicle-technical-royal-decree-1968/p-14ca8b0b82b6a0e62a8c8d0c (context), vehicle-technical-royal-decree-1968/p-e13cf0daeea7f09742138475 (cited), vehicle-technical-royal-decree-1968/p-b0f7b856825fd57740613fc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f","kind":"obligation","title":"VLAREM II art. 5.15.0.6 §§ 1-2: at car parks, garages and repair workshops (rubric 15), noise-disturbing activities are prohibited on working days between 19:00 and 7:00 and on Sundays and public holidays unless the permit provides otherwise; measures prevent noise and vibration nuisance from vehicle traffic, ventilation and air-conditioning, and from warming up engines or running refrigeration units on parked vehicles, in particular at least 50 m between an open-air car park and any neighbouring dwelling and, for refrigeration units, a noise buffer screen towards dwellings within 100 m, or equivalent measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76ad92fcc10f787fb4468e36","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden op werkdagen tussen 19 uur en 7 uur alsmede op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"§ 2. De nodige maatregelen dienen getroffen om de buurt niet te hinderen door geluid en trillingen veroorzaakt door:\n1° het verkeer van motorvoertuigen van, naar en op de parkeerplaatsen;\n2° de luchtconditioneringsapparaten, ventilatoren enz. aangewend om de parkeerruimten, garages en herstellings-werkplaatsen te verluchten of te ventileren;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"3° het warmdraaien van motoren of de werking van koelinstallaties op geparkeerde motorvoertuigen; hiertoe dient inzonderheid tussen een niet in een gesloten lokaal ingerichte parkeerplaats en elke naburige woning een ruimtelijke scheiding te bestaan van tenminste 50 m; bij werking van koelinstallaties op geparkeerde voertuigen dient daarenboven tussen de parkeerplaats en de naburige woningen gelegen binnen een straal van 100 m een geluidsdempend buffer-scherm voorzien."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f53b3c59d262bad4fa48864","versionStart":"2019-10-01","quote":"Andere maatregelen die gelijkwaardige waarborgen om de buurt te vrijwaren van geluid- en trillingshinder bieden, zijn eveneens toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f6be92769453c9643f4fb0e2","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3\n15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-0e5178b43d95c59ff10c46f9","versionId":"1553165","versionStart":"2026-11-03","quote":"15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A\n15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A"},{"id":"e10","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-274ab3b9bde924a8e76beabd","quote":"Art. 1_VLAAMS_GEWEST.\n<KB 16-11-1984, art. 1> § 1. Classificatie volgens de internationale voertuigcategorieën :\n(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>\n(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.)"},{"id":"e11","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-0d19587eef5802e93ec92219","quote":"AF - Voertuig voor meerdere doeleinden\nAndere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in één enkele ruimte.\nEvenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :\n1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;\nEen \"zitplaats\" wordt als aanwezig beschouwd indien het voertuig is uitgerust met \"toegankelijke\" zitplaatsverankeringen;\nOnder \"toegankelijke zitplaatsverankeringen\" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen \"toegankelijk\" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;\n2. P - (M + N x 68) > N x 68, waarin :\nP = de technische toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen met uitzondering van die van de bestuurder."},{"id":"e12","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-96dc6b82f818c753f9caa6b2","quote":"2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen."},{"id":"e13","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton."},{"id":"e14","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-da6c081d9d5c596f646cb17b","quote":"BB Bestelwagen\nBC Opleggertrekkend voertuig\nBD Aanhangwagentrekkend voertuig (aanhangwagentrekker)\nEen als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :\n1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,\nof\n2. het aan beide hierna genoemde voorwaarden voldoet :\ni) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en\nii) P - (M + N x 68) <= N x 68, waarbij :\nP = technisch toelaatbare maximummassa in beladen toestand (in kg);\nM = massa in rijklare toestand (in kg);\nN = aantal zitplaatsen, die van de bestuurder niet meegerekend.\nEen zitplaats wordt als aanwezig beschouwd indien het voertuig met \"toegankelijke\" zitplaatsverankeringen is uitgerust."},{"id":"e15","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"44. \"personenwagen\" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e16","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-a6ade412b8c1204384053e87","quote":"47. \"wagen voor dubbel gebruik\" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;"},{"id":"e17","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;"},{"id":"e18","sourceId":"vehicle-technical-royal-decree-1968","passageId":"p-e13cf0daeea7f09742138475","quote":"1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;"}],"actor":{"text":"Operator of a car park, garage or repair workshop for motor vehicles classified under rubric 15.","evidenceIds":["e1","e2","e5","e6","e7","e8","e9"]},"action":{"text":"Keep noise-disturbing work within 7:00-19:00 on working days and off Sundays and public holidays, and take measures against noise and vibration from vehicles, ventilation and engines or refrigeration units.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The 50 m separation applies to a car park not set up in a closed room where engines are warmed up or refrigeration units run; the buffer screen applies when refrigeration units run on parked vehicles and dwellings lie within 100 m.","evidenceIds":["e3"]},{"text":"Rubric 15 (classification list, version from 3 November 2026) covers: 15.1, a covered or open space where 3 to 25 motor vehicles or trailers that are not passenger cars, mopeds, motorcycles or rail vehicles are parked (class 3), or more than 25 (class 2); 15.2, workshops for inspecting, repairing and maintaining motor vehicles, bodywork included, other than those of 15.3 (class 3); 15.3, such workshops using more than 10 inspection pits or lifts when wholly in an industrial area, or more than 4 elsewhere (class 2).","evidenceIds":["e6","e7","e8","e9"]},{"text":"How vehicles count for rubric 15.1: the rubric itself refers to art. 1, § 2, 44° of the royal decree of 15 March 1968 for the definition of 'personenwagen'. In the version of art. 1 for the Flemish Region, 44° defines a 'personenwagen' as a category M1 vehicle whose passenger space is designed and built exclusively for carrying persons. Category N1 covers vehicles designed and built for carrying goods with a maximum mass of at most 3.5 tonnes, § 3 places dual-use cars fitted for goods, tractors and light lorries up to 3 500 kg in N1, and places passenger cars, dual-use cars and minibuses in M1. A contractor's van of category N1 is not of category M1, so it is not a 'personenwagen' and counts towards rubric 15.1, as do its lorries and trailers. An M1 multi-purpose vehicle of body type AF is treated as category N (code FA) when it has at most six seats besides the driver's and P - (M + N x 68) > N x 68; such a vehicle also counts. A van of body type BB of at most 3 500 kg is not treated as category N when it has more than six seats besides the driver's, or at most six and P - (M + N x 68) <= N x 68. An employee's private car of category M1 whose passenger space is built only to carry persons is a 'personenwagen' and is not counted.","evidenceIds":["e6","e7","e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the quiet hours.","evidenceIds":["e1"]},{"text":"Other measures offering equivalent protection against noise and vibration are allowed.","evidenceIds":["e4"]}],"timing":[{"text":"No noise-disturbing activities on working days between 19:00 and 7:00, nor on Sundays and public holidays.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 50 m separation; buffer screen for dwellings within a 100 m radius.","evidenceIds":["e3"]}],"limitations":["Research proposition reviewed by Opus against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines.","Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Chapter 5.15 applies to installations under rubric 15 of the classification list (art. 5.15.0.1). Rubric 15 is quoted from the saved annex extract (flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03, publisher version 1553165 from 3 November 2026, passage p-0e5178b43d95c59ff10c46f9), read on 10 December 2026. On that reading, a contractor's depot falls under 15.1 when 3 or more motor vehicles or trailers other than passenger cars, mopeds, motorcycles and rail vehicles are parked there, covered or not, and a workshop where it inspects, repairs or maintains its own vehicles falls under 15.2 or 15.3; 15.2 names no lower threshold in the quoted row. The definition of 'personenwagen' that rubric 15 relies on is stated by the rubric itself: its heading refers to art. 1, § 2, 44° of the royal decree of 15 March 1968. VLAREM II art. 1.1.2 gives no definition of its own, and the saved VLAREM II text does not define the term elsewhere. That decree is saved (vehicle-technical-royal-decree-1968, Justel consolidation updated to 27 November 2026) and was read on 10 December 2026: art. 1, §§ 1 to 3, in the version for the Flemish Region (last footnote: decree of the Flemish Government of 15 July 2022, in force 1 November 2022). Point 44° reads the same in the federal, Walloon and Brussels versions. The rubric does not say which regional version or which date of the decree it means; using the Flemish version as in force now is a reading. That a dual-use M1 car ('wagen voor dubbel gebruik', 47°) is not a 'personenwagen' and so counts is a literal reading of 44° and 47°, not stated. The rubric counts the vehicles parked in the space and does not distinguish who owns them; that an employee's private N1 van parked at the depot counts, and a private M1 passenger car does not, is a reading. Which category a BB van of at most 3 500 kg has when it is not treated as category N, and so whether it counts, is not stated in the quoted text and is not claimed. Whether a minibus (48°, category M1 with a van or bus body) is a 'personenwagen' is not claimed. Where a vehicle's category is shown (for instance on its registration papers) is not in the quoted text. The class figure is read from the position in the extracted table rows, which carry no column headings. The letter A at the end of the 15.2 and 15.3 rows is not claimed: counted by position it stands four cells after the class figure, in the last column of the row, and not in column 5 (the environmental coordinator column of art. 4.1.9.2.1). Rubrics 15.4 (vehicle washing) and 15.6 (damaged vehicles and wrecks) were read and are not claimed.","Chapter 4.5 (general noise conditions) applies in addition and was not read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vehicle-technical-royal-decree-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e1","e5"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 15), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.15.0.6 stands in the archived Codex Vlaanderen in its version from 1 October 2019, so for the main rule the date is later than strictly necessary. The Codex shows no start date for the scope article 5.15.0.1. The quoted vehicle definitions of the royal decree of 15 March 1968 carry older amendment markers or none. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae0bc4f1-359c-4106-be16-b08ea012be19

- inputSha256: `81cf59bf8ac4ab194e49680bb21dbfb3ba05e2e1656057b15725d0c6268ccae2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6b77611c9c1c61a287a7beb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7e14369cc7bc93d5aa8a9f22 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-c2484522f6c12f1560a8a565 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-61d820967dd0edbe4959f799 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a47ca30f97fa288a2a5867a6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f219cb895a697ce6b8ba942a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae0bc4f1-359c-4106-be16-b08ea012be19","kind":"reference","title":"VLAREM II, art. 5.17.3.3.1: the subsection on dangerous gases in fixed tanks covers stores of rubric 17.1.2.2, not those existing on 1 May 1999","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e4","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7e14369cc7bc93d5aa8a9f22","quote":"Art. 5.17.3.3.1. §1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks of rubric 17.1.2.2 of the classification list.","evidenceIds":["e1"]},"action":{"text":"Falls under subsection 5.17.3.3 for that store.","evidenceIds":["e1"]},"conditions":[{"text":"The royal decree of 21 October 1968 on stores of liquefied commercial propane, butane or mixtures in fixed unrefrigerated tanks remains unaffected.","evidenceIds":["e1"]}],"exceptions":[{"text":"The subsection does not apply to stores existing on 1 May 1999, except as provided in art. 5.17.3.3.17.","evidenceIds":["e2"]}],"timing":[{"text":"The quoted article version is dated from 4 October 2014.","evidenceIds":["e3"]}],"limitations":["For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-2a2ca13d-80ad-407d-9928-14c72c57f101; this record states only the scope of subsection 5.17.3.3.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","evidenceIds":["e1"],"note":"Atomic successor: the scope of subsection 5.17.3.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5","e6","e1","e2","e3"],"note":"The Codex Vlaanderen heading of Art. 5.17.3.3.1 shows a version from 4 October 2014, but Art. 265 of the Flemish decree of 16 May 2014, which introduced this article, replaced section 5.17.3 only from 1 June 2015, and rubric 17 was replaced from the same day (Art. 32, 14°). The later date is used. An earlier rule on the same stores may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aef1fabd-f284-4735-81d5-68bd971e105f

- inputSha256: `c287a13c09971bbf0365e3860f02ee673c5db34ea9f7ae6b1c711cc0e793e557`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c69e1ba40654eceb8de26d0 (context), flemish-vlarem-ii-1995/p-f5025b86828b8bc26ada89cd (cited), flemish-vlarem-ii-1995/p-761c97529836f50aeaa36eec (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8c48c52a0c5710a55f9097e9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2632466ea169a8367c4455bb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8cb22323bf10d255800f982 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aef1fabd-f284-4735-81d5-68bd971e105f","kind":"deadline","title":"Filling of quarries, excavations and other pits, notice of slope repairs (VLAREM II art. 5.60.8, second sentence, version from 4 October 2014): the operator of a rubric 60 filling installation reports every repair of an actual instability of more than 250 m³ that affected a final slope or the plot boundary within 24 hours, by fax, e-mail or letter, to the division responsible for environmental enforcement and the division responsible for natural resources","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5025b86828b8bc26ada89cd","versionStart":"2014-10-04","quote":"De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2632466ea169a8367c4455bb","versionStart":"2014-10-04","quote":"De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."}],"actor":{"text":"The operator of an installation for the full or partial filling of quarries, excavations or other pits (rubric 60, VLAREM II chapter 5.60).","evidenceIds":["e1","e3"]},"action":{"text":"Reports the repair to the division responsible for environmental enforcement and to the division responsible for natural resources, by fax, e-mail or letter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A repair of an actual instability with a volume of more than 250 m³ in which a final slope or the plot boundary was affected.","evidenceIds":["e1","e2"]},{"text":"The filling is classified under rubric 60 (chapter 5.60 applies to rubric 60 installations): the deepest point of the pit lies at least 1.5 m below ground level (measured before the first filling), and the capacity is 1,000 to 10,000 m³ (class 2) or more than 10,000 m³ (class 1); the rubric lists no class below 1,000 m³.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Outside rubric 60 (and so outside chapter 5.60): functional raising and backfilling with soil materials above ground level to make land ready for building or to realise an earthwork or building, and filling exposed below-ground structures (for example cellars) during building or demolition works with soil materials fit for use as soil; filling with waste falls under rubric 2.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Within 24 hours; the passage does not say whether the period runs from the start or the completion of the repair.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"More than 250 m³.","evidenceIds":["e1"]},{"text":"Rubric 60 classes: 1,000 to 10,000 m³ class 2; more than 10,000 m³ class 1; pit at least 1.5 m deep.","evidenceIds":["e4","e5","e6"]}],"limitations":["Split from lk-1847805e-d13d-44cb-bb83-277580d94170 (LR5 improvement 2026-12-16); sibling successor lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63 (repair as soon as possible). The immediate notice of the instability itself to the mayor and supervisors (art. 5.60.6) is lk-3b414e0a-2d51-428d-9ab5-77291bc8765f.","For Flie: an office reminder after a recorded repair is possible; the notice itself stays with the operator, and Flie must not decide that a slip is below the threshold.","Force: the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still shows art. 5.60.8 in the version 'vanaf 2014-10-04' (e2); Official Gazette amending decrees were not read. Art. 5.60.1 (scope of chapter 5.60) carries no start date in Codex ('(vanaf )'), so from when the scope wording applies is unknown.","Rubric 60 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026). Whether a given filling is classified depends on the pit depth before the first filling, the capacity and the filling material, which the company or its permit establishes; Flie must not conclude that a company or site is classified. The duty is the operator's (exploitant) under the environmental permit; who that is on a given site was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1847805e-d13d-44cb-bb83-277580d94170","evidenceIds":["e1"],"note":"Successor for the second sentence of art. 5.60.8 (24-hour notice of repairs above 250 m³) of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e3"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.8 stands in the archived Codex Vlaanderen in its version from 4 October 2014, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca

- inputSha256: `e4302cff7d98646b1cce3f48c085bcc191a4a24debfcb8d824aa9773a0b943c7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (cited), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (cited), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context), flemish-vlarem-ii-1995/p-88e819f3bbeb143290e03574 (cited), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (cited), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (cited), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (cited), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca","kind":"obligation","title":"VLAREM II arts. 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2 (underground tanks for dangerous liquids, rubric 17, buried directly or placed in a pit, versions from 1 January 2025): every tank other than an existing tank (art. 5.17.4.2.11) or a tank first classified in rubric 17.2 or 17.3 on 1 June 2015 (art. 5.17.4.2.12 § 1, or, for conditions that became stricter on 1 June 2015, a tank permitted before that date under the former rubric 17.2 or 17.3, § 6) has a permanent leak-detection system, for tanks buried directly meeting annex 5.17.3, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 5,000 l, or below 10,000 l for tanks storing group 2 dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50f8fa1db5cb2a9814d9ebf9","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-88e819f3bbeb143290e03574","quote":"Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58f77494570b7ecff5f758a6","versionStart":"2025-01-01","quote":"§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58f77494570b7ecff5f758a6","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."}],"actor":{"text":"Operator of a classified underground tank for dangerous liquids (section 5.17.4, rubric 17), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e5","e6","e7","e8","e9"]},"action":{"text":"Equips every such tank with a permanent leak-detection system; art. 5.17.4.2.4 § 2 (tanks buried directly) adds that the system meets the corresponding provisions of annex 5.17.3.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"A tank that replaces an existing tank meets all rules of the decree apart from the separation distances (art. 5.17.4.2.11 § 7), and a tank that replaces a tank first classified on 1 June 2015 meets all rules of the chapter apart from the distance and prohibition rules and the separation distances (art. 5.17.4.2.12 § 4); the existing-tank and 1 June 2015 regimes stated under the exceptions therefore do not carry over to the replacement tank.","evidenceIds":["e24","e25"]}],"exceptions":[{"text":"No obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 5,000 l, or below 10,000 l if the tank is meant for group 2 dangerous liquids; the conditions are cumulative.","evidenceIds":["e2","e5"]},{"text":"Existing tanks (art. 5.17.4.2.11 §§ 1 and 2, which include gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995; definition in lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) are outside the distance and prohibition rules and the provisions of the section on the construction and installation of tanks, their pipes and the filling point (§ 3; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a). They had to be fitted with a leak-detection system meeting annex 5.17.3 by the dates of the § 5 table, and need none for group 2 liquids inside a water-catchment area or protection zone below 5,000 l, nor outside such a zone below 5,000 l for group 1 or below 10,000 l for group 2, whatever the tank material (§ 6; see lk-da869569-47a9-4349-a4ba-d0e85838fd20). § 6 names no exemption for group 3 liquids.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Underground tanks of dangerous substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date are likewise outside those construction and installation provisions (art. 5.17.4.2.12 § 1). They had to be fitted with a leak-detection system meeting annex 5.17.3 by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside (§ 2), and need none for group 2 liquids inside such a zone below 5,000 l, nor outside below 5,000 l for group 1 or below 10,000 l for group 2 (§ 3; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e16","e17","e18","e19","e20","e21"]},{"text":"Underground tanks whose storage of dangerous products was permitted on 1 June 2015, or for which a permit application or notification of a minor change was filed before that date, under rubric 17.2 or 17.3 as it applied before 1 June 2015, and which from 1 June 2015 are classified in the amended rubrics 17.2 or 17.3 and subject to stricter conditions, get, as regards the stricter conditions and without prejudice to special permit conditions, the same transitional provisions as the tanks of § 1 (art. 5.17.4.2.12, § 6). Whether the leak-detection duty is such a stricter condition for a given tank depends on the rules that applied to it before 1 June 2015, which were not read; it is not concluded here.","evidenceIds":["e16","e26"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to these rules (art. 5.17.4.1.2 § 2: 'niet onderworpen aan de voorschriften van dit reglement'); stores in ports, along quays or in railway yards meant for the regular short-term storage of such products remain subject to the decree.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e4","e2","e5"]}],"quantities":[{"text":"Exemption thresholds: individual water capacity below 5,000 l, or below 10,000 l for tanks for group 2 dangerous liquids.","evidenceIds":["e2","e5"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.17.4.2.4 and 5.17.4.2.5 in their versions from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions. Groups 1 to 3 of dangerous liquids are defined in art. 1.1.2, not re-read here.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection rules (arts. 5.17.4.2.11 §§ 3, 5 and 6 and 5.17.4.2.12 §§ 1 to 3, stated under the exceptions; the exemptions are also lk-da869569-47a9-4349-a4ba-d0e85838fd20). The articles do not say in so many words whether art. 5.17.4.2.4 § 2 or 5.17.4.2.5 § 2 is a construction and installation provision; this record bounds itself to the other tanks and does not settle that point. Art. 5.17.4.2.12 § 6 is stated under the exceptions; which conditions became stricter for a given tank on 1 June 2015 was not analysed. What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3, not re-read here.","Only art. 5.17.4.2.4 § 2 itself names annex 5.17.3. For art. 5.17.4.2.5 § 2 the link to that annex follows from art. 5.17.4.1.21 (lk-6d258f4b-b7e6-4925-95f5-657e17456385), under which leak-detection systems are made and checked according to annex 5.17.3. The flammable-liquid counterpart (section 5.6.1) is lk-e8b5c100-683b-446a-96e5-0cafce1af367.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1897df65-3477-4f58-8505-ffa5150911d7, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the section 5.17.4 paragraphs only. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): bounded the title to tanks that are neither existing tanks nor tanks first classified on 1 June 2015 and added the leak-detection regimes of arts. 5.17.4.2.11 §§ 3, 5 and 6 and 5.17.4.2.12 §§ 1 to 3 as exceptions, naming lk-da869569-47a9-4349-a4ba-d0e85838fd20 and lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, as blind Opus initial reviews (claude-w25-rev-a and -b) asked; quotations re-checked against the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281), added the art. 5.17.4.1.2 § 2 exclusion of short-term storage linked to transport and the replacement-tank rules of arts. 5.17.4.2.11 § 7 and 5.17.4.2.12 § 4, quoted from the archived VLAREM II text; § 7 refers to 'dit besluit' and § 4 to 'dit hoofdstuk'. The two parallel paragraphs (arts. 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2) stay in one record because their duty and exemption are worded identically; only the first names annex 5.17.3.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): added art. 5.17.4.2.12, § 6 (tanks permitted before 1 June 2015 under the former rubric 17.2 or 17.3 get the § 1 transitional provisions for the stricter conditions) to the title and the exceptions, quoted from the archived VLAREM II text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1897df65-3477-4f58-8505-ffa5150911d7","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e4","e5","e6","e7","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.17.4.2.4 and 5.17.4.2.5 and of the exemption articles 5.17.4.2.11 and 5.17.4.2.12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b409baf7-dc52-459d-92e5-d08604d27107

- inputSha256: `4daed4b29973eefbd3c2a2ee22759d44336dcc5ec184d7f05e2b20e1364c9a3d`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-b284926b546801ce1f27dda8 (context), flemish-vlarem-ii-1995/p-1ed03c5cc9766e97797175b3 (cited), flemish-vlarem-ii-1995/p-141d075708fe6a7a8c356640 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b409baf7-dc52-459d-92e5-d08604d27107","kind":"obligation","title":"VLAREM II art. 5.16.4.3.3 § 1, first sentence (filling centres for movable LPG containers): the filling posts and the other spaces of art. 5.16.4.3.1 are surrounded by a sturdy non-combustible enclosure at least 2.50 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.3. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). Art. 5.16.4.3.3 § 1 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Surround the filling posts and the other spaces of art. 5.16.4.3.1 with a sturdy, non-combustible enclosure at least 2.50 m high.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The 'other spaces' of art. 5.16.4.3.1 are: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.3 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Enclosure height: at least 2.50 m (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.3 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The prohibitions within the enclosure are the separate record lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a.","§§ 2 to 5 of the article are not claimed here: notices and locked doors at the entrances, building materials in the zone, equipotential bonding and the limit on vehicles in the zone (p-ec718c9d382f09908aa7bc09).","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown. Whether art. 3.2.1.1 (siting rules) matters for the enclosure is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000073; rubric 16.4 read, indoor rule and 1.50 m zone of §§ 4 and 5 and the transitional rules added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000073","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.3 § 1, first sentence (enclosure)."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e2","e6","e11"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 16.4), which sets the scope, is quoted in its version from 3 November 2026. The Codex Vlaanderen prints Arts. 5.16.4.3.3, 5.16.4.3.1 and 5.16.4.1.1 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5

- inputSha256: `c78572ef42f3b00535757d8e42a883805791454f3616ed46ae5bd842cb20a80d`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-cd775e2d40ac5f12f7873719 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5","kind":"prohibition","title":"VLAREM II art. 4.4.1.2, a) (classified installations in air protection zones): peat, lignite and coal agglomerates that are not smokeless may not be burned to heat buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-13f7484cf3f6215e8987e104","versionId":"1533300","versionStart":"2026-12-12","quote":"18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Do not burn peat, lignite or coal agglomerates that are not smokeless for heating buildings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]},{"text":"Point a) was replaced by the decree of 19 January 1999, art. 43, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-15694e69-38aa-4299-8663-5f19ae70dda4 and lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, a) (banned solid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e6","e1","e2","e4"],"note":"Latest start among the parts the record relies on: the definitions of the two kinds of protection zone in Art. 1.1.2, to which the article refers, stand in their version from 12 December 2026. The Codex Vlaanderen prints Art. 4.4.1.2 as a single version without a start date, but its marker shows that point a) was replaced with effect from 1 May 1999 (decree of 19 January 1999, Art. 43). For the ban itself the date is therefore later than strictly necessary; it applied before with earlier zone definitions."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479

- inputSha256: `ee2145259a56dd9cd6327fd26642159bb59fdd7f2f4b96647266e838606a0b6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.1 (construction control after a change of destination of a built tank, version from 1 January 2025): where a tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank, or where the necessary documents are missing, the expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, judging whether an incomplete construction file suffices; a construction control that follows filling with another liquid than the one the tank was designed for is likewise carried out under points 2.1 and 2.2; such a control ends in a report approving or rejecting the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and if the builder is unknown the operator provides that plate himself without the builder's name and mark","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde\nhouder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."}],"actor":{"text":"The expert (who may carry out the control and writes the report) and the operator of the tank (who wants to use it as a classified tank and, if the builder is unknown, provides the identification plate).","evidenceIds":["e2","e5"]},"action":{"text":"The expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, and judges whether an incomplete construction file gives enough information; after the control a report approves or rejects the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and where the builder is unknown the operator provides that plate himself.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank; or the necessary documents are missing.","evidenceIds":["e2"]},{"text":"Third paragraph: a construction control that a tank undergoes because it is filled with another liquid than the one it was designed for is carried out as set out in points 2.1 and 2.2. The paragraph says how such a control is done, not when it is required; for section 5.6.1 tanks, art. 5.6.1.1.10, first subparagraph, 8° (version from 1 January 2025) provides that a tank cannot be filled with another liquid than the one it was designed for unless an examination under annex 5.17.2 by an environmental expert in the discipline tanks for gases or dangerous substances, or by a competent expert, has shown that the tank is suitable and the installation meets the decree.","evidenceIds":["e4","e8"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and flemish-vlarem-ii-1995-codex-2026-12-13) show annex 5.17.2 under the same heading 'BIJLAGE 5.17.2. (vanaf 2025-01-01)' with identical text, and their table of contents lists it as '5.17.2. (01/01/2025 - ...)'. Art. 68 of the archived Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, Codex text) replaces annex 5.17.2 by annex 1 to that decree, and its art. 72 makes the decree enter into force on 1 January 2025. The Belgian Official Gazette texts were not read, and an amendment after 13 December 2026 was not checked.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Art. 5.6.1.1.10, first subparagraph, 8° is quoted only for section 5.6.1 tanks; whether chapter 5.17 and chapter 6.5 contain a similar rule was not read for this proposition.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The different-liquid paragraph is now stated as a rule on how the control is carried out, not as a separate ground for a late control, and the operative rule of art. 5.6.1.1.10, first subparagraph, 8° is added.","LR5 improvement 2026-12-24: the currency limitation on annex 5.17.2 now states what the archived Codex copies of 10 and 13 December 2026 and the replacing decree of 6 September 2024 (art. 68 and 72) show, instead of saying that force was not verified (finding f1 of the final review claude-w25-rev-b, package lp-c84c9135b785a91176efd59a).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e5"],"note":"Atomic successor: annex 5.17.2, point 2.3.1 (construction control after a change of destination)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e6","e8"],"note":"Start of the archived Codex Vlaanderen version of annex 5.17.2, shown in its own heading (the archive labels the passage Art. 6.5.7.2), and of Art. 5.6.1.1.10. Point 6 limits this version of the annex to tanks built from that date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-9feb0418-2635-4896-965a-944630c62943)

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

### flemish-vlarem-ii-1995 p-38e747cdd88a032a0754061f (cited by lk-9feb0418-2635-4896-965a-944630c62943)

```text
ART. 5.17.4.3.10. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3b4ff4bb309230fb60244dbf (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.
Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden.
De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag.
```

### flemish-vlarem-ii-1995 p-ec755265b95d8210434dc9a2 (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen, en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-ffe9be45f2f62c8b7147f165 (cited by lk-9feb0418-2635-4896-965a-944630c62943)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a334472ec31e9aea66d0eefe (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
ART. 5.17.4.3.11. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Ingeval het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-9feb0418-2635-4896-965a-944630c62943, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-9feb0418-2635-4896-965a-944630c62943)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-9feb0418-2635-4896-965a-944630c62943)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-9feb0418-2635-4896-965a-944630c62943)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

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

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-a3fc27905581241658773ed6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
[Afdeling 5.5.1. Algemene bepalingen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.1.1.
5.5.1.1. (20/09/2013 - ...)
5.5.1.2.
5.5.1.2 (03/11/2026 - ...)
5.5.1.3.
5.5.1.3. (03/11/2026 - ...)
5.5.1.4.
5.5.1.4. (23/02/2017 - ...)
5.5.1.5.
5.5.1.5. (23/02/2017 - ...)
5.5.1.6.
5.5.1.6. (03/11/2026 - ...)
5.5.1.7.
5.5.1.7. (01/06/2015 - ...)
[Afdeling 5.5.2. Inrichtingen voor de opslag en het behandelen van restvloeistoffen, en inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die behoren bij een inrichting voor de opslag en het behandelen van restvloeistoffen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.2.1.
5.5.2.1. (20/09/2013 - ...)
5.5.2.2.
5.5.2.2. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.5.2.3.
5.5.2.3. (20/09/2013 - ...)
5.5.2.4.
5.5.2.4. (20/09/2013 - ...)
5.5.2.5.
5.5.2.1 (20/09/2013 - ...)
[HOOFDSTUK 5.6. BRANDSTOFFEN EN BRANDBARE VLOEISTOFFEN (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Subafdeling 5.6.1.1. Algemene bepalingen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.1.1.
5.6.1.1.1. (01/06/2015 - ...)
5.6.1.1.2.
5.6.1.1.2. (23/02/2017 - ...)
5.6.1.1.3.
5.6.1.1.3. (23/02/2017 - ...)
5.6.1.1.4.
5.6.1.1.4. (23/02/2017 - ...)
5.6.1.1.5.
5.6.1.1.5. (01/06/2015 - ...)
5.6.1.1.6.
```

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.6.1.1.6. (01/06/2015 - ...)
5.6.1.1.7.
5.6.1.1.7. (01/06/2015 - ...)
5.6.1.1.8.
5.6.1.1.8. (01/06/2015 - ...)
5.6.1.1.9.
5.6.1.1.9. (01/10/2019 - ...)
5.6.1.1.10.
5.6.1.1.10. (01/01/2025 - ...)
5.6.1.1.11.
5.6.1.1.11. (01/01/2025 - ...)
5.6.1.1.12.
5.6.1.1.12. (01/06/2015 - ...)
5.6.1.1.13.
5.6.1.1.13. (01/06/2015 - ...)
5.6.1.1.14.
5.6.1.1.14. (01/01/2025 - ...)
[Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.2.1.
5.6.1.2.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-f48cca7c15521c8166f515db (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.2. (01/06/2015 - ...)
5.17.3.3.3.
5.17.3.3.3. (23/02/2017 - ...)
5.17.3.3.4.
5.17.3.3.4. (01/06/2015 - ...)
5.17.3.3.5.
5.17.3.3.5. (01/06/2015 - ...)
5.17.3.3.6.
5.17.3.3.6. (01/06/2015 - ...)
5.17.3.3.7.
5.17.3.3.7. (01/06/2015 - ...)
5.17.3.3.8.
5.17.3.3.8. (05/09/2016 - ...)
5.17.3.3.9.
5.17.3.3.9. (23/02/2017 - ...)
5.17.3.3.10.
5.17.3.3.10. (01/06/2015 - ...)
5.17.3.3.11.
5.17.3.3.11. (01/06/2015 - ...)
5.17.3.3.12.
```

### flemish-vlarem-ii-1995 p-fe0fd895257e91c08353b0a7 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.12. (23/02/2017 - ...)
5.17.3.3.13.
5.17.3.3.13. (01/06/2015 - ...)
5.17.3.3.14.
5.17.3.3.14. (01/06/2015 - ...)
5.17.3.3.15.
5.17.3.3.15. (01/06/2015 - ...)
5.17.3.3.16.
5.17.3.3.16. (23/02/2017 - ...)
5.17.3.3.17.
5.17.3.3.17. (23/02/2017 - ...)
[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
[Subafdeling 5.17.4.1. Algemene bepalingen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.1.1.
5.17.4.1.1. (01/06/2015 - ...)
5.17.4.1.2.
5.17.4.1.2. (01/06/2015 - ...)
5.17.4.1.3.
5.17.4.1.3. (01/10/2019 - ...)
5.17.4.1.4.
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
5.17.4.1.4. (23/02/2017 - ...)
5.17.4.1.5.
5.17.4.1.5. (01/06/2015 - ...)
5.17.4.1.6.
5.17.4.1.6. (23/02/2017 - ...)
5.17.4.1.7.
5.17.4.1.7. (01/06/2015 - ...)
5.17.4.1.8.
5.17.4.1.8. (01/10/2019 - ...)
5.17.4.1.9.
5.17.4.1.9. (01/10/2019 - ...)
5.17.4.1.10.
5.17.4.1.10. (26/11/2022 - ...)
5.17.4.1.11.
5.17.4.1.11. (01/06/2015 - ...)
5.17.4.1.12.
5.17.4.1.12. (23/02/2017 - ...)
5.17.4.1.13.
5.17.4.1.13. (01/10/2019 - ...)
5.17.4.1.14.
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cb76c6223931f657d2208031 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
Afdeling 4.3.2. Indirecte lozing in grondwater van bedrijfsafvalwater dat stoffen van lijst II van bijlage 2B bevat
4.3.2.1.
4.3.2.1. (06/10/2024 - ...)
4.3.2.2.
4.3.2.2. (06/10/2024 - ...)
4.3.2.3.
4.3.2.3. (06/10/2024 - ...)
Afdeling 4.3.3. Indirecte lozing in grondwater van huishoudelijk afvalwater
4.3.3.1.
4.3.3.1. (08/04/2025 - ...)
Afdeling 4.3.4 Metingen en controle
Subafdeling 4.3.4.1 Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.3.4.1.1.
4.3.4.1.1. (06/10/2024 - ...)
HOOFDSTUK 4.4. BEHEERSING VAN LUCHTVERONTREINIGING
Afdeling 4.4.1. Algemene bepalingen
4.4.1.1.
4.4.1.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ce52cfd9497f351fdaef3518 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.4.1.2.
4.4.1.2. (... - ...)
Afdeling 4.4.2. Algemene installatievoorschriften
BBT
4.4.2.1.
4.4.2.1. (04/10/2014 - ...)
Evacuatie afvalgassen
4.4.2.2.
4.4.2.2. (23/02/2017 - ...)
Minimumhoogte schoorstenen of geleide kanalen
4.4.2.3.
4.4.2.3. (23/02/2017 - ...)
Mededelingsplicht
4.4.2.4.
4.4.2.4. (04/10/2014 - ...)
Overgangsregeling voor bestaande installaties
4.4.2.5.
4.4.2.5. (04/10/2014 - ...)
Afdeling 4.4.3. [Emissiegrenswaarden (verv. BVR 16 mei 2014, art. 84, I: 6 oktober 2014)]
4.4.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-081202e24445298f0ca0ddb3 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.4.3.1. (23/02/2017 - ...)
4.4.3.2.
4.4.3.2. (23/02/2017 - ...)
4.4.3.3.
4.4.3.3. (12/12/2026 - ...)
Afdeling 4.4.4. Meetstrategie en toetsing meetwaarden
4.4.4.1.
4.4.4.1. (01/10/2019 - ...)
4.4.4.2.
4.4.4.2. (01/10/2019 - ...)
4.4.4.3.
4.4.4.3. (03/09/2022 - ...)
4.4.4.4.
4.4.4.4. (01/10/2019 - ...)
4.4.4.5.
4.4.4.5. (23/02/2017 - ...)
Afdeling 4.4.5. Wintersmogperiodes
4.4.5.1.
4.4.5.1. (04/10/2014 - ...)
4.4.5.2.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4bf4b06b5480e65b89710d1e (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
- "lichthinder": hinder tengevolge van kunstlicht;
- "klemtoonverlichting": verlichting, bedoeld om de aandacht te trekken of om het verlichte onderwerp te accentueren;
- "lichtreclame": door middel van lichtgevende boodschappen de aandacht vestigen op een produkt, een merknaam of de naam van een inrichting.
DEFINITIES LUCHTVERONTREINIGING (deel 2, 3, 4, 5 en 6)
ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-13f7484cf3f6215e8987e104 (cited by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m³).uur, tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-cd775e2d40ac5f12f7873719 (context by lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn
dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van
3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
```

### flemish-vlarem-ii-1995 p-061a0a8b3fd04ab5cbc503bd (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
ART. 5.30.3.3. (vanaf 2012-03-31)
Het is verboden om afvalwater, afkomstig van het productieproces, te lozen.
```

### flemish-vlarem-ii-1995 p-12548694554a6a0203773dc2 (cited by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
ART. 5.30.4.1. (vanaf 2012-03-31)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubrieken 30.2.1°, c), en 30.3, c), van de indelingslijst.
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen van deze afdeling vanaf 1 januari 2015.
```

### flemish-vlarem-ii-1995 p-23386106e0f0cc2853da3a09 (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
ART. 5.31.0.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-fd7efc008c92269b43c83f4e (cited by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
ART. 5.30.4.2. (vanaf 2017-02-23)
Het is verboden om afvalwater, afkomstig van het productieproces, te lozen, tenzij dit voor tijdelijke inrichtingen uitdrukkelijk wordt vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-2d1d945ea91b3d722920d6c6 (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
ART. 5.32.10.2. (vanaf 2017-02-23)
Verbods- en afstandsregels
```

### flemish-vlarem-ii-1995 p-7fee16b7c346aa40fb9700a1 (cited by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
| a) | tot en met 0,2 MW, waarbij wel een of meer van de hierboven vermelde verwijderingsactiviteiten plaatsvinden | 2 | | | | O
| b) | meer dan 0,2 MW | 1 | M | B | M2 | A
29.6 | De opslag van meer dan 10.000 ton schroot dat voldoet aan de criteria van de Europese Verordening 333/2011 en niet ingedeeld is in rubriek 2 | 1
01/04/2019 Rubriek 30 tot 36.4. (vanaf 2026-11-03)
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
1° | met een geïnstalleerde totale drijfkracht van:
a) 5 kW tot en met 10 kW | 3
b) meer dan 10 kW tot en met 200 kW | 2 | T | N
c) meer dan 200 kW | 1 | T | N
2° | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | 2 | T | N
30.2. | de productie van
1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | | | | O
c) | meer dan 200 kW | 1 | | B | M2 | O
2° | cementklinkers
a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M, X, Yk | A | M1 | O,S
3° | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-02f5f820a381c674a945dcb5 (cited by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
4° | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | T | N
c) | meer dan 200 kW | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
1. | 5 kW tot en met 10 kW | 3
2. | meer dan 10 kW tot en met 200 kW | 2 | G | | | A
3. | meer dan 200 kW | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-95e7c74af17d16f6cf8717ee (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | 1 | N,M | B | M2 | O
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
1° | 1 tot en met 10 ha | 2 | T
2° | meer dan 10 ha | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
1° | a) | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | meer dan 5000 kW | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
a) | meer dan 50 kW tot en met 20 MW | 2
b) | meer dan 20 MW | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-industrial-emissions-decree-2026-10-01 p-e2b25f379206eec8a326a4d8 (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
3° overige walserijen 1 M A M2 B
29.2.2. staaldraadtrekkerijen 1 M A M2 B
";
132° in rubriek 29.3.1, 3°, a) en b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
133° in rubriek 29.4.1, b), en rubriek 29.4.3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
134° rubriek 29.5.1 wordt vervangen door wat volgt:
"
29.5.1. smederijen:
1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer 1 E,M,X A M1 B,S
2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers 1 E,M,X A M1 B,S
";
135° in rubriek 29.5.3, 3°, a) en b), wordt aan kolom 6 de code "M2" toegevoegd;
136° in rubriek 29.5.4, 3°, a) en b), wordt aan kolom 6 de code "M2" toegevoegd;
137° in rubriek 29.5.5, 3°, wordt in kolom 6 de letter "P" vervangen door de code "M2";
138° in rubriek 29.5.5, 4°, wordt in kolom 6 de letter "P" vervangen door de code "M1";
139° in rubriek 29.5.6, a), wordt in kolom 6 de letter "P" vervangen door de code "M1";
140° in rubriek 29.5.7, 1°, c), en 2°, c), wordt in kolom 6 de letter "P" vervangen door de code "M2";
141° in rubriek 29.5.8 wordt in kolom 6 de letter "P" vervangen door de code "M2";
142° rubriek 29.5.9 wordt opgeheven;
143° in rubriek 29.5.10, 2°, b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
```

### flemish-industrial-emissions-decree-2026-10-01 p-9332b6af6f9139321ec42519 (cited by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
144° rubriek 30.2 wordt vervangen door wat volgt:
"
30.2. de productie van:
1° voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
a)5 kW tot en met 10 kW 3
b)meer dan 10 kW tot en met 200 kW 2 O
c)meer dan 200 kW 1 B M2 O
2° cementklinkers:
a)in draaiovens met een productiecapaciteit van meer dan 500 ton per dag 1 E,M,X, Yk A M1 O,S
b)in andere ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X, Yk A M1 O,S
3° kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X, Yk A M1 O,S
4° magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag 1 E,M,X A M1 O,S
";
145° in rubriek 30.4 wordt in kolom 6 de letter "E" vervangen door de code "M2";
146° in rubriek 30.5 wordt in kolom 6 de letter "P" vervangen door de code "M2";
147° in rubriek 30.6, 3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
148° in rubriek 30.9 wordt in kolom 6 de letter "E" vervangen door de code "M2";
149° in rubriek 30.10, 2°, wordt aan kolom 6 de code "M2" toegevoegd;
150° in rubriek 31.2, b), wordt in kolom 6 de letter "P" vervangen door de code "M2";
151° in rubriek 31.3 wordt in kolom 6 de letter "P" vervangen door de code "M2";
```

### flemish-industrial-emissions-decree-2026-10-01 p-b3e936b5fc9f0f1828355e78 (context by lk-a3edc23f-a238-48a3-b443-c1401d6b50d0)

```text
152° in rubriek 33.1 wordt in kolom 6 de letter "P" vervangen door de code "M1";
153° rubriek 33.2 wordt vervangen door wat volgt:
"
33.2. papier- en kartonfabrieken:
a) vervaardigen van papier met minder dan 15% as van kraftliner en edele verpakkingen of van tissues met een geïnstalleerde totale drijfkracht van:
1° a)5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 3 O
2° a) meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt 2 A
b) meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 2 A
3° a) meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt 1 M A M2 A
b) meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 1 M A M2 A
b) vervaardigen van papier met 15% en meer as, van papier met meer dan 25% houtslijp of gestreken papier, met een geïnstalleerde totale drijfkracht van:
1° a)5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 3 O
2° a) meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt 2 A
b) meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 2 A
3° a) meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt 1 M A M2 A
b) meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt 1 M A M2 A
c) vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt 3 O
```

### flemish-vlarem-ii-1995 p-3074215f617b90ae0bdd7641 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.9. (vanaf 2019-10-01)
Controles
```

### flemish-vlarem-ii-1995 p-e189e1e9e5f391b78cd6a01d (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 1. Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement. De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen.
```

### flemish-vlarem-ii-1995 p-89f7035e1410b6e3a3ecc445 (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 2. De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd. Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties.
```

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4, lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-642a4a98d289d9215498b0fa (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§6. In tankenparken met bestaande houders zoals vermeld in paragraaf 1 die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12.
```

### flemish-vlarem-ii-1995 p-5a4d8e12a56114b773aeb567 (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-c62cb2d4d53722322bac7b4d (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
ART. 5.17.4.4.1.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.1.2. (vanaf 2026-12-12)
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
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cbc7c775456b8f2dc64fc11f (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
5.30.0.2.
5.30.0.2. (... - ...)
5.30.0.3.
5.30.0.3. (19/04/2013 - ...)
5.30.0.4.
5.30.0.4. (02/10/2014 - ...)
5.30.0.5.
5.30.0.5. (19/04/2013 - ...)
5.30.0.6.
5.30.0.6. (04/10/2014 - ...)
5.30.0.7.
5.30.0.7. (23/02/2017 - ...)
5.30.0.7bis.
5.30.0.7bis. (05/09/2016 - ...)
5.30.0.8.
5.30.0.8. (31/03/2012 - ...)
[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]
5.30.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2a88a5a66c2f693425aeb5a2 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.1.1. (... - ...)
5.30.1.2.
5.30.1.2. (... - ...)
5.30.1.3.
5.30.1.3. (01/10/2019 - ...)
5.30.1.4.
5.30.1.4. (31/03/2012 - ...)
[Afdeling 5.30.2. Asfaltbetoncentrales (verv. BVR 16 mei 2014, art. 318, I: 4 oktober 2014)]
5.30.2.1.
5.30.2.1. (04/10/2014 - ...)
5.30.2.2.
5.30.2.2. (05/09/2016 - ...)
5.30.2.3.
5.30.2.3. (05/09/2016 - ...)
5.30.2.4.
5.30.2.4. (04/10/2014 - ...)
5.30.2.5.
5.30.2.5. (04/10/2014 - ...)
5.30.2.6.
5.30.2.6. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5bc786d2a6a49d8e08f51174 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2 worden eveneens als nieuwe inrichtingen beschouwd, en dit voor wat de subrubriek 3.4. en 3.6.3. van de indelingslijst betreft, de hierna aangegeven ingedeelde inrichtingen die niet in werking waren op de erbij vermelde data, of waarvan de verwerkingscapaciteit sinds die data voor de desbetreffende stoffen met meer dan 100 % is vergroot:
- op 27 maart 1982, voor lozingen van kwik, zoals bedoeld in Richtlijn 82/176/EEG;
- op 24 oktober 1983, voor lozingen van cadmium, zoals bedoeld in Richtlijn 83/513/EEG;
- op 17 maart 1984, voor lozingen van kwik, zoals bedoeld in Richtlijn 84/156/EEG;
- op 17 oktober 1984, voor lozingen van hexachloorcyclohexaan (HCH), zoals bedoeld in Richtlijn 84/491/EEG;
- op 4 juli 1987, voor lozingen van tetrachloorkoolstof, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van DDT, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van 2,3,4,5,6-pentachloorfenol-l-hydroxy-benzeen en haar zouten (PCP), zoals be-doeld in Richtlijn 86/280/EEG;
- op 25 juni 1989, voor lozingen van aldrin, dieldrin, endrin en isodrin, zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbenzeen (HCB), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbutadieen (HCBD), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van chloroform, zoals bedoeld in Richtlijn 88/347/EEG;
- "de de subentiteit van het departement, bevoegd voor geluidshinder, bevoegd voor geluidshinder" : de subentiteit van het departement, bevoegd voor geluidshinder;
- "de afdeling, bevoegd voor het internationaal milieubeleid" : de subentiteit van het departement, bevoegd voor het internationaal beleid;
- "de Vlaamse minister" : de Vlaamse minister, bevoegd voor het leefmilieu;
- "de afdeling, bevoegd voor erkenningen" : de afdeling milieu, bevoegd voor de omgevingsvergunning : de afdeling binnen het Departement LNE van de Vlaamse overheid die bevoegd is voor de omgevingsvergunning;
- "gebied" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :
a) een gebied, bepaald in de gewestplannen, met bestemmingsvoorschriften als vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, en de ermee vergelijkbare gebieden;
b) een gebied, bepaald in de algemene of bijzondere plannen van aanleg;
c) als er een categorie van gebiedsaanduiding voor een gebied is aangegeven in de gewestelijke, provinciale of gemeentelijke ruimtelijke uitvoeringsplannen, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening een van de volgende categorieën van gebiedsaanduiding :
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd8809d6ece6341821f83a76 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-275e49bd8df7f0ca815c6177 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4b1778db45aaf2278b98e1 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-34030665bb225dc0df366df5 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft.
In zoverre de bepalingen waarop de afwijking betrekking heeft tevens zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt ze ook voor deze vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3770b179f1c045d1e83b1efb (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De afwijking, vermeld in het eerste lid, is geldig tot een van de volgende gevallen zich voordoet :
1° de geldigheidsduur van de omgevingsvergunning waarop ze betrekking heeft verstrijkt;
2° als de afwijking voor een beperkte termijn is verleend : bij het verstrijken van die termijn;
3° als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, als gevolg van :
a) een evaluatie als vermeld in artikel 1.4.1.1 of 1.4.2.1, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
b) een verzoek of ambtshalve initiatief tot bijstelling van het voorwerp of de duur van de omgevingsvergunning, vermeld in artikel 83 van het decreet van 25 april 2014, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
4° de voorwaarden waarvan afwijking is verleend, worden opgeheven of vervangen door andere voorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a2927a31bad7d07e3db97ef (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.2. (vanaf 2017-02-23)
De afdeling Milieu, bevoegd voor de omgevingsvergunning, onderzoekt de ontvankelijkheid en volledigheid van de afwijkingsaanvraag.
Bij het onderzoek naar de ontvankelijkheid en volledigheid wordt nagegaan of de afwijkingsaanvraag de gegevens, vermeld in artikel. 1.2.2ter.1, § 2, bevat.
Als de afwijkingsaanvraag onvolledig is, vraagt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de aanvrager met een beveiligde zending de ontbrekende gegevens of documenten binnen een termijn van dertig dagen, die ingaat op de dag na de datum van de verzending van het volledigheidsverzoek, bij de aanvraag te voegen.
Het resultaat van het onderzoek naar de ontvankelijkheid en volledigheid van de afwijkingsaanvraag wordt met een beveiligde zending meegedeeld aan de aanvrager binnen een termijn van dertig dagen, die ingaat vanaf de dag na de datum waarop de aanvraag is ingediend of vanaf de dag na de datum waarop de ontbrekende gegevens en documenten zijn ontvangen.
Als de aanvrager nalaat de ontbrekende gegevens of documenten, vermeld in het derde lid, binnen de termijn van dertig dagen bij de afwijkingsaanvraag te voegen, wordt de afwijkingsaanvraag van rechtswege als onvolledig beschouwd.
Als de afwijkingsaanvraag onontvankelijk of onvolledig is, wordt de procedure definitief stopgezet.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9fd31ffcfaa296b934e1f92 (cited by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.3. (vanaf 2017-02-23)
Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels en voor afwijkingsaanvragen als vermeld in artikel 1.4 van titel III van het VLAREM, zal de afdeling Milieu, bevoegd voor de omgevingsvergunning, op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de aanvraag ontvankelijk en volledig is, de aanvraag ter beschikking stellen van de betrokken gemeente, met de opdracht om een openbaar onderzoek in te stellen.
Voor de organisatie van het openbaar onderzoek zijn de bepalingen van titel 3, hoofdstuk 5, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning van overeenkomstige toepassing, waarbij :
1° de vergunningsaanvraag of de aanvraag tot omgevingsvergunning moet worden gelezen als de afwijkingsaanvraag;
2° de vergunningsaanvrager moet worden gelezen als de aanvrager van de afwijkingsaanvraag.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bfee2d0b8d5db9062645182e (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.4. (vanaf 2017-02-23)
Op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is, stelt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de afwijkingsaanvraag ter beschikking van de GOVC, vermeld in artikel 40 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, brengt aan de GOVC advies uit binnen een termijn van zestig dagen vanaf de dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is. De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan als ze dat noodzakelijk acht, het advies inwinnen van de adviesinstanties, vermeld in artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als de aanvrager bij het indienen van de afwijkingsaanvraag vraagt om gehoord te worden, wordt hij gehoord door de GOVC.
De GOVC brengt op basis van het aanvraagdossier, het advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en, in voorkomend geval, de adviezen die deze afdeling heeft ingewonnen, een advies uit binnen een termijn van negentig dagen vanaf de dag na de datum waarop de afwijkingsaanvraag aan haar ter beschikking is gesteld.
Voor de toepassing van dit artikel zetelen in de GOVC naast de personen, vermeld in artikel 40, § 1, 1° tot en met 4°, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, de adviesinstanties die over de afwijkingsaanvraag een advies hebben uitgebracht.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-a6ce6221-58a5-4c87-bd5e-8185165f6fe1)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-25d840d888a8c364ddafb12a (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-778907386ee56bb7f3ba5602 (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bd9fc0bd814ac47b5978dc66 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-50e04f7371e59ac42b4124d5 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
5bis.19.8.4.12.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.13. Stookinstallaties
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-086da9c2894b8eb6b5934cb3 (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995 p-77b3aa24dec34e26b88c98ba (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-76ad92fcc10f787fb4468e36 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 1. Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden op werkdagen tussen 19 uur en 7 uur alsmede op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-9f53b3c59d262bad4fa48864 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 2. De nodige maatregelen dienen getroffen om de buurt niet te hinderen door geluid en trillingen veroorzaakt door:
1° het verkeer van motorvoertuigen van, naar en op de parkeerplaatsen;
2° de luchtconditioneringsapparaten, ventilatoren enz. aangewend om de parkeerruimten, garages en herstellings-werkplaatsen te verluchten of te ventileren;
3° het warmdraaien van motoren of de werking van koelinstallaties op geparkeerde motorvoertuigen; hiertoe dient inzonderheid tussen een niet in een gesloten lokaal ingerichte parkeerplaats en elke naburige woning een ruimtelijke scheiding te bestaan van tenminste 50 m; bij werking van koelinstallaties op geparkeerde voertuigen dient daarenboven tussen de parkeerplaats en de naburige woningen gelegen binnen een straal van 100 m een geluidsdempend buffer-scherm voorzien.
Andere maatregelen die gelijkwaardige waarborgen om de buurt te vrijwaren van geluid- en trillingshinder bieden, zijn eveneens toegelaten.
```

### flemish-vlarem-ii-1995 p-f7c105532d8e8a5d0e18f277 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.7. (vanaf 2019-10-01)
De volgende plaatsen zijn uitgerust met een vloeistofdichte vloer:
1° de plaatsen waar voertuigwrakken worden gestald waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d);
2° de plaatsen waar geaccidenteerde voertuigen worden gestald.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de vloeistofdichte vloer aangesloten op een lekdicht afwateringssysteem dat voorzien is van een koolwaterstofafscheider en slibvangput, zodat gelekte vloeistoffen noch de bodem noch het grondwater noch het oppervlaktewater kunnen verontreinigen.
De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-c2ca6aae462061f1a3378721 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
12.4. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
12.4. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
12.4. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
12.4. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
12.5. | | | | | | Shuntreactoren | | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
12.6 | 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 2
12.6 | 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | | B | M2 | O
12.6 | 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | | | | | | | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
13.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
13.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
13.2. | 2° | | | a) | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2
13.2. | 2° | | | b) | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
14. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | O
14. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3 | | | | O
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-0e5178b43d95c59ff10c46f9 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
14. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
14. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
14. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | B
14. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
15.1. | 1° | | | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 3
15.1. | 2° | | | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | | | | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | | | | | | | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
15.3. | 1° | | | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | | | | 2 | | | | A
15.3. | 2° | | | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | | | | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
15.4. | 1° | | | volledig gelegen in een industriegebied | | | | 3
15.4. | 2° | | | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
15.4. | 2° | | | a) | | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 3
15.4. | 2° | | | b) | | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
15.6. | 1° | | | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 3 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-68597ebd5853327cae86f819 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
15.6. | 2° | | | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | | | | 2 | | | | B
15.6. | | | | Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
```

### vehicle-technical-royal-decree-1968 p-7a5b60c1ce02d6c60d2255ba (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
[8 126. "gebreken": de technische defecten of andere incidenten van niet-naleving die tijdens een technische controle langs de weg worden vastgesteld;]8
[7 127. "kleine gebreken": gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen voor het milieu, en andere kleine vormen van niet-naleving;]7
[7 128. "grote gebreken": gebreken die de veiligheid van het voertuig in gevaar kunnen brengen of gevolgen kunnen hebben voor het milieu, of andere weggebruikers in gevaar kunnen brengen, en andere belangrijke gevallen van niet-naleving;]7
[7 129. "gevaarlijke gebreken": gebreken die een direct en onmiddellijk gevaar vormen voor de verkeersveiligheid of gevolgen hebben voor het milieu, en die rechtvaardigen dat een lidstaat of zijn bevoegde instanties het gebruik van het voertuig op de openbare weg kan of kunnen verbieden.]7
[9 130. "intermodale vervoerverrichting":
a) gecombineerd vervoer als gedefinieerd in artikel 1 van richtlijn 92/106/EEG van de Raad (*) voor het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, of
b) het vervoer van een of meer containers of wissellaadbakken, met een totale lengte van ten hoogste 45 voet, waarbij gebruik wordt gemaakt van vervoer over water, op voorwaarde dat de afstand van het begin- of het eindvervoer over de weg op het grondgebied van de Unie niet groter is dan 150 km. De bovenvermelde afstand van 150 km mag worden overschreden om de dichtstbij gelegen, geschikte vervoersterminal voor de voorgenomen dienst te bereiken, indien het vervoer wordt verricht met:
i) voertuigen die voldoen aan artikel 32bis, 3.2.3., eerste lid, c), e), f), of
ii) voertuigen die voldoen aan artikel 32bis, eerste lid, 1 3.2.3., d) et g), indien dergelijke afstanden zijn toegelaten in de betrokken lidstaat.
Voor intermodale vervoersverrichtingen kan de dichtstbij gelegen, geschikte vervoersterminal die de dienst verleent, gelegen zijn in een andere lidstaat dan de lidstaat waarin de zending werd ingeladen of uitgeladen;]9
[9 "Emissievrij voertuig": een emissievrij zwaar voertuig, zoals gedefinieerd in artikel 3, punt 11, van Verordening EU 2019/1242 van het Europees Parlement en de Raad."]9
§ 3. Verhoudingen tussen de internationale en de nationale voertuigcategorieën :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
```

### vehicle-technical-royal-decree-1968 p-274ab3b9bde924a8e76beabd (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorieën>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<KB 2017-10-02/06, art. 1, 074; Inwerkingtreding : 03-11-2017>
(7)<BESL 2018-11-29/02, art. 2, 082; Inwerkingtreding : 01-12-2018>
(8)<BWG 2018-05-17/18, art. 1, 083; Inwerkingtreding : 20-05-2018>
(9)<BESL 2022-09-01/11, art. 4, 095; Inwerkingtreding : 06-10-2022>
Art. 1_VLAAMS_GEWEST.
<KB 16-11-1984, art. 1> § 1. Classificatie volgens de internationale voertuigcategorieën :
(1. (Categorie M : Voor het vervoer van passagiers ontworpen en gebouwde motorvoertuigen met tenminste vier wielen.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
(Categorie M1 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Voertuigen van categorie M1 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
[2 ...]2
AA - Sedan
ISO norm 3833 - 1977, punt 3.1.1.1, met inbegrip van voertuigen met meer dan vier zijramen.
```

### vehicle-technical-royal-decree-1968 p-0d19587eef5802e93ec92219 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
AB - Voertuig met achterklep
Sedan (AA) met een klep aan de achterzijde van het voertuig.
AC - Stationwagen
ISO norm 333 - 1977, punt 3.1.1.4.
AD - Coupé
ISO norm 3833 - 1977, punt 3.1.1.5.
AE - Cabriolet
ISO norm 3833 - 1977, punt 3.1.1.6.
AF - Voertuig voor meerdere doeleinden
Andere motorvoertuigen dan die genoemd onder AA tot en met AC bestemd voor het vervoer van personen en hun bagage of goederen, in één enkele ruimte.
Evenwel, zal een voertuig van type AF niet beschouwd worden als van categorie M1, maar van categorie N en gecodificeerd als FA, indien het aan de twee volgende voorwaarden voldoet :
1. Het aantal zitplaatsen met uitzondering van die voor de bestuurder bedraagt niet meer dan zes;
Een "zitplaats" wordt als aanwezig beschouwd indien het voertuig is uitgerust met "toegankelijke" zitplaatsverankeringen;
Onder "toegankelijke zitplaatsverankeringen" worden verstaan verankeringen die kunnen worden gebruikt. Om te voorkomen dat verankeringen "toegankelijk" zijn maakt de fabrikant het gebruik ervan fysiek onmogelijk, door bijvoorbeeld de afdekplaten vast te lassen of door soortgelijke vaste bevestigingsmiddelen aan te brengen die niet met behulp van gewoonlijk beschikbaar gereedschap kunnen worden verwijderd;
2. P - (M + N x 68) > N x 68, waarin :
P = de technische toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen met uitzondering van die van de bestuurder.
[2 ...]2
(Categorie M2 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van ten hoogste 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
```

### vehicle-technical-royal-decree-1968 p-dbc2cd715c75827e6747757a (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
(Categorie M3 : Voor het vervoer van passagiers ontworpen en gebouwde voertuigen met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend, en met een maximale massa van meer dan 5 ton.) <KB 2003-03-17/34, art. 1, 026; Inwerkingtreding : 01-05-2003>
Afzonderlijke classificatie voor voertuigen van de categorieën M2 en M3 :
Voertuigen van de categorieën M2 en M3 zijn onderverdeeld in klassen volgens volgende criteria :
a) voor de voertuigen met een capaciteit van meer dan 22 passagiers, de bestuurder niet inbegrepen :
Klasse I : voertuigen gebouwd met ruimte voor staande passagiers, zodat passagiers vaak kunnen in- en uitstappen;
Klasse II: voertuigen voornamelijk gebouwd voor het vervoer van zittende passagiers en ontworpen voor het vervoer van staande passagiers in het gangpad en/of op een zone die overeenkomt met maximaal twee dubbele zitplaatsen;
Klasse III : voertuigen uitsluitend gebouwd voor het vervoer van zittende passagiers;
b) voor voertuigen met een capaciteit van maximaal 22 passagiers, de bestuurder niet meegerekend :
Klasse A : voertuigen bestemd voor het vervoer van staande passagiers; een voertuig van deze klasse heeft zitplaatsen en moet zones voor staande passagiers hebben;
Klasse B : voertuigen bestemd voor het vervoer van zittende passagiers; een voertuig van deze klasse heeft geen enkele voorziening voor staande passagiers.) <KB 2002-10-21/32, art. 1, 023; Inwerkingtreding : 30-10-2002>
[2 De voertuigen van de categorieën M2 en M3 worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
a) Voertuigen van klasse I
CA enkeldeks
CB dubbeldeks
CC geleed en enkeldeks
CD geleed en dubbeldeks
CE enkeldeks met lage vloer
CF dubbeldeks met lage vloer
CG geleed enkeldeks met lage vloer
CH geleed dubbeldeks met lage vloer
```

### vehicle-technical-royal-decree-1968 p-96dc6b82f818c753f9caa6b2 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
b) Voertuigen van klasse II
CI enkeldeks
CJ dubbeldeks
CK geleed enkeldeks
CL geleed dubbeldeks
CM enkeldeks met lage vloer
CN dubbeldeks met lage vloer
CO geleed enkeldeks met lage vloer
CP geleed dubbeldeks met lage vloer
c) Voertuigen van klasse III
CQ enkeldeks
CR dubbeldeks
CS geleed enkeldeks
CT geleed dubbeldeks
d) Voertuigen van klasse A
CU enkeldeks
CV enkeldeks met lage vloer
e) Voertuigen van klasse B
CW enkeldeks]2
2. [Categorie N : Voor het vervoer van goederen ontworpen en gebouwde motorvoertuigen met ten minste vier wielen.
```

### vehicle-technical-royal-decree-1968 p-da6c081d9d5c596f646cb17b (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
Categorie N1 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van ten hoogste 3,5 ton.
Categorie N2 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 3,5 ton, doch niet meer dan 12 ton.
Categorie N3 : Voor het vervoer van goederen ontworpen en gebouwde voertuigen met een maximummassa van meer dan 12 ton.]2
[2 De voertuigen van de categorie N worden onderverdeeld volgens type en code van het koetswerk op volgende wijze :
BA Vrachtwagen
BB Bestelwagen
BC Opleggertrekkend voertuig
BD Aanhangwagentrekkend voertuig (aanhangwagentrekker)
Een als BB geclassificeerd voertuig met een technisch toelaatbare maximummassa van niet meer dan 3500 kg wordt echter niet als een voertuig van de categorie N beschouwd indien :
1. het meer dan zes zitplaatsen heeft, die van de bestuurder niet meegerekend,
of
2. het aan beide hierna genoemde voorwaarden voldoet :
i) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt niet meer dan zes, en
ii) P - (M + N x 68) <= N x 68, waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust.
Een voertuig dat als BA, BB geclassificeerd is met een technisch toelaatbare maximummassa van meer dan 3500 kg en dat voor BC of BD aan ten minste één van de onderstaande voorwaarden voldoet, wordt echter niet als een voertuig van de categorie N beschouwd :
1) het aantal zitplaatsen, die van de bestuurder niet meegerekend, bedraagt meer dan acht, of
```

### vehicle-technical-royal-decree-1968 p-825647deb7f308a753b0a035 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
2) P - (M + N x 68) <= N x 68 waarbij :
P = technisch toelaatbare maximummassa in beladen toestand (in kg);
M = massa in rijklare toestand (in kg);
N = aantal zitplaatsen, die van de bestuurder niet meegerekend.
Een zitplaats wordt als aanwezig beschouwd indien het voertuig met "toegankelijke" zitplaatsverankeringen is uitgerust]2
3. Categorie 0 : Aanhangwagens (met inbegrip van opleggers).
- Categorie 01 : Aanhangwagens met een maximale massa van ten hoogste 0,75 ton.
- Categorie 02 : Aanhangwagens met een maximale massa van meer dan 0,75 ton, doch niet meer dan 3,5 ton.
- Categorie 03 : Aanhangwagens met een maximale massa van meer dan 3,5 ton, doch niet meer dan 10 ton.
- Categorie 04 : Aanhangwagens met een maximale massa van meer dan 10 ton.
[2 De voertuigen van de categorie O worden op de volgende manier gecodeerd :
DA Oplegger
DB Autonome aanhangwagen
DC Middenasaanhangwagen]2
(4. Terreinvoertuigen (symbool G).
a) De voertuigen van categorie N1 met een maximale massa van ten hoogste 2 ton en de voertuigen van categorie M1 worden als terreinvoertuigen beschouwd, indien ze voorzien zijn van :
- ten minste één vooras en ten minste één achteras die ontworpen zijn om gelijktijdig te worden aangedreven, met inbegrip van voertuigen waarvan de aandrijving op één van de assen kan worden ontkoppeld,
- ten minste één differentieelblokkerings-mechanisme of ten minste één mechanisme waarmee een soortgelijk effect wordt bewerkstelligd, en indien met het voertuig een helling van 30 % kan worden overwonnen, berekend voor een voertuig zonder aanhangwagen.
Voorts voldoen ze aan ten minste vijf van de volgende zes eisen :
- een oploophoek hebben van ten minste 25°,
```

### vehicle-technical-royal-decree-1968 p-013d8cfaf8094f130b682198 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
15. "eenstapstypegoedkeuring" : de procedure voor de goedkeuring van een voertuig in zijn geheel in één handeling;
16. "gemengde typegoedkeuring" : de stapsgewijze typegoedkeuringsprocedure waarbij in de laatste fase van de goedkeuring van het gehele voertuig een of meer systemen worden goedgekeurd zonder dat voor deze systemen een goedkeuringscertificaat moet worden afgegeven;
17. "typegoedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat aan een type voertuig, systeem, onderdeel of technische eenheid goedkeuring is verleend;
18. "individueel goedkeuringscertificaat" : het document waarmee de goedkeuringsinstantie officieel certificeert dat voor een bepaald voertuig goedkeuring is verleend;
19. "certificaat van overeenstemming" : het document in bijlage 31 dat door de fabrikant wordt afgegeven om te certificeren dat een voertuig op het ogenblik van de productie aan alle regelgevingen voldeed;
20. "keuringsbewijs" : document dat aan diegene die het voertuig aanbiedt, door het keuringsstation wordt afgeleverd en dat het resultaat van de keuring vermeldt;
21. "de inverkeerstelling van een voertuig in België" : de handeling waarbij het voertuig in het verkeer wordt gebracht onder dekking van een Belgische kentekenplaat;
22. "technische fiche" : document dat door de fabrikant of zijn gemachtigde voor de voertuigen van de categorieën N2, N3, O3 en O4 wordt afgeleverd en dat de specifieke technische gegevens van het voertuig vermeldt;
23. "keuringsvignet" : klever die de geldigheidsduur van het keuringsbewijs voor bedrijfsvoertuigen vermeldt;
24. "voertuigtype" : alle tot een categorie behorende voertuigen die ten minste op de in bijlage 24 vermelde essentiële punten identiek zijn. Een voertuigtype kan varianten en uitvoeringen omvatten;
25. "basisvoertuig" : elk voertuig dat in de eerste fase van een meerfasentypegoedkeuringsprocedure wordt gebruikt;
26. "incompleet voertuig" : elk voertuig dat nog minstens één voltooiingsfase moet ondergaan om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
27. "voltooid voertuig" : elk voertuig dat na de meerfasentypegoedkeuringsprocedure te hebben doorlopen aan de toepasselijke technische voorschriften van dit besluit voldoet;
28. "compleet voertuig" : elk voertuig dat niet hoeft te worden voltooid om aan de toepasselijke technische voorschriften van dit besluit te voldoen;
29. "voertuig uit restantvoorraad" : elk voertuig dat deel uitmaakt van een voorraad en dat niet kan worden geregistreerd, verkocht of in het verkeer gebracht omdat nieuwe technische voorschriften in werking zijn getreden waarvoor het niet is goedgekeurd;
30. "systeem" : een geheel van inrichtingen die gecombineerd zijn om in een voertuig een of meer specifieke functies te vervullen, en dat aan de voorschriften van de regelgevingen moet voldoen;
31. "onderdeel" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor onafhankelijk van een voertuig typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
32. "technische eenheid" : een inrichting die aan de voorschriften van een regelgeving moet voldoen, en die bedoeld is om deel uit te maken van een voertuig en waarvoor afzonderlijk, maar alleen met betrekking tot een of meer specifieke voertuigtypes, typegoedkeuring kan worden verleend indien de regelgeving daarin uitdrukkelijk voorziet;
33. "originele onderdelen of uitrustingsstukken" : onderdelen of uitrustingsstukken die worden geproduceerd volgens de specificaties en productienormen die de voertuigfabrikant heeft verstrekt voor de productie van onderdelen of uitrustingsstukken die bestemd zijn voor de montage van het betrokken motorvoertuig. Hieronder vallen ook onderdelen en uitrustingsstukken die in dezelfde productielijn als de betrokken onderdelen of uitrustingsstukken zijn geproduceerd. Tot het bewijs van het tegendeel wordt ervan uitgegaan dat onderdelen originele onderdelen zijn, indien de onderdelenfabrikant certificeert dat de onderdelen van gelijke kwaliteit zijn als de onderdelen die voor de montage van het betrokken motorvoertuig zijn gebruikt en dat zij volgens de specificaties en productienormen van de fabrikant van het voertuig zijn vervaardigd;
34. "fabrikant" : persoon of instantie die tegenover de goedkeuringsinstantie verantwoordelijk is voor alle aspecten van de goedkeurings- en vergunningsprocedure en die instaat voor de overeenstemming van de productie. Het is niet noodzakelijk dat deze persoon of instantie rechtstreeks betrokken is bij alle fasen van de constructie van het voertuig, het systeem, het onderdeel of de technische eenheid dat/die aan de goedkeuringsprocedure wordt onderworpen;
```

### vehicle-technical-royal-decree-1968 p-a6ade412b8c1204384053e87 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
35. "vertegenwoordiger van de fabrikant" : elke in de Gemeenschap gevestigde natuurlijke of rechtspersoon die door de fabrikant is aangewezen om hem bij de goedkeuringsinstantie te vertegenwoordigen en namens hem op te treden bij aangelegenheden die onder dit besluit vallen. Wanneer de term "fabrikant" wordt gebruikt, wordt daaronder de fabrikant of zijn vertegenwoordiger verstaan;
36. "virtuele testmethode" : computer-simulatie, daaronder begrepen berekeningen die aantonen dat een voertuig, systeem, onderdeel of technische eenheid aan de technische voorschriften van een regelgeving voldoet. Voor testdoeleinden hoeft bij de virtuele methode geen gebruik te worden gemaakt van fysieke voertuigen, systemen, onderdelen of technische eenheden;
37. "informatiedossier" : het complete dossier met, naargelang het gewenste type goedkeuring, de informatie bedoeld in artikel 7, die door de aanvrager is verstrekt;
38. "informatiepakket" : het informatiedossier met de testrapporten en alle andere documenten die de technische dienst of de goedkeuringsinstantie tijdens de uitoefening van haar functie aan het informatiedossier heeft toegevoegd;
39. "inhoudsopgave bij het informatiepakket" : het document met de inhoudsopgave van het informatiepakket, waarvan alle bladzijden zijn genummerd of van andere tekens zijn voorzien. Dit document geeft een overzicht van de opeenvolgende stappen in het beheer van de typegoedkeuringsprocedure, met name de data van alle herzieningen en bijwerkingen;
40. "voertuig" : elk motorvoertuig of zijn aanhangwagen, volgens de onderstaande definities;
41. "motorvoertuig" : elk gemotoriseerd voertuig dat zich op eigen kracht voortbeweegt, ten minste vier wielen heeft, compleet, voltooid of incompleet is en een door de constructie bepaalde maximumsnelheid van meer dan 25 km/h kan bereiken, met uitzondering van motorvoertuigen van de categorie L bepaald in richtlijn 2002/24/EG en omgezet in het koninklijk besluit van 26 februari 2003 tot wijziging van artikel 1 van het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
42. "hybride motorvoertuig" : een voertuig met ten minste twee verschillende energie-omzetters en twee verschillende energieopslagsystemen (aan boord) ten behoeve van de aandrijving van het voertuig;
43. "hybride elektrisch voertuig" : een hybride voertuig dat ten behoeve van de mechanische aandrijving energie put uit beide van de volgende aan boord opgeslagen energiebronnen/krachtbronnen :
- een verbruiksbrandstof;
- een opslagvoorziening voor elektrische energie/kracht (bv. accu, condensator, vliegwiel/generator enz.);
44. "personenwagen" : elk voertuig van de categorie M1 waarvan de passagiersruimte uitsluitend is ontworpen en gebouwd voor het vervoer van personen en dat, bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
45. "voertuig voor speciale doeleinden" : een voertuig dat bedoeld is voor het verrichten van diensten waarvoor een bijzondere carrosserie-uitvoering en/of uitrusting vereist is. Deze categorie omvat ook de voor rolstoelen toegankelijke voertuigen;
46. "voertuigen voor speciale doeleinden andere dan een kampeerwagen, gepantserd voertuig, ambulance, lijkwagen, voor rolstoelen toegankelijk voertuig" : voertuigen bedoeld voor het verrichten van diensten waarvoor een bijzondere koetswerkuitvoering en/of uitrusting is vereist. De code voor deze voertuigen is SG;
47. "wagen voor dubbel gebruik" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen en zaken dat, bij het gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend;
48. "minibus" : elk voertuig van de categorie M1 ontworpen en gebouwd voor het vervoer van personen, dat bij gebruik voor het bezoldigde vervoer van personen, ten hoogste acht plaatsen mag bevatten, die van de bestuurder niet meegerekend, en dat is voorzien van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen;
49. "autobus" of "autocar" : elk voertuig van de categorie M2 of M3 ontworpen en gebouwd voor het vervoer van zittende passagiers of zittende en staande passagiers;
50. "gelede autobus of autocar" : elke autobus of autocar bestaande uit twee of meer stijve delen met een scharnierende verbinding. Een verbinding tussen de passagiersruimten van de onderscheiden delen biedt de passagiers vrije doorgang; de stijve delen zijn permanent verbonden, zodat zij slechts kunnen worden gescheiden door een ingreep met behulp van faciliteiten die normaliter alleen in een werkplaats aanwezig zijn;
51. "dubbeldeksbus of - autocar" : elke autobus of autocar waarvan de passagiersruimten zich ten minste in één deel boven elkaar bevinden en waarvan de bovenruimte geen plaats biedt aan staande passagiers;
52. "trolleybus" : elke met een elektrische motor uitgeruste autobus die de nodige voortbewegingsenergie via een bovenleiding opneemt. Het uitrusten van een trolleybus met een hulpmotor die toelaat de opname van elektrische energie te onderbreken zonder het voortbewegen van het voertuig daarbij te moeten onderbreken, wijzigt de aard van het voertuig niet;
```

### vehicle-technical-royal-decree-1968 p-3e69f4d66255c71a3b05e1fd (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f; excerpt; retrieve the complete passage with source.passages)

```text
53. "met bezoldigd vervoer van personen gelijkgesteld gratis vervoer" : de vervoerdiensten voorzien bij artikel 2, tweede lid, 1° en 2°, van de besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en bij artikel 1 van de wet van 26 april 1962 betreffende het gemeenschappelijk vervoer van de leerlingen van de onderwijsinrichtingen;
54. "bestelwagen" : een vrachtwagen met een in het koetswerk geïntegreerde cabine;
55. "vrachtwagen" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het vervoer van goederen.
Hij kan ook een aanhangwagen trekken;
56. "trekker" : elk motorvoertuig van de categorie N1, N2 of N3 dat uitsluitend of hoofdzakelijk is ontworpen of gebouwd voor het trekken van opleggers of aanhangwagens;
57. "aanhangwagentrekkend voertuig" ("aanhangwagentrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van aanhangwagens anders dan opleggers. Een dergelijk voertuig kan zijn uitgerust met een laadplatform;
58. "opleggertrekkend voertuig" ("opleggertrekker") : elk trekkend voertuig dat uitsluitend of hoofdzakelijk is ontworpen en gebouwd voor het trekken van opleggers;
59. "landbouw- of bosbouwtrekker" : elk motorvoertuig op wielen of rupsbanden, met ten minste twee assen en een door de constructie bepaalde maximumsnelheid van niet minder dan 6 km/h, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens voor de land- of bosbouw. Hij kan zijn ingericht om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en/of kan met zitplaatsen voor meerijders worden uitgerust;
60. "aanhangwagen voor de land- of bosbouw" : elk voertuig dat is bestemd voor het vervoeren van ladingen en is ontworpen om door een landbouw- of bosbouwtrekker te worden getrokken. Aanhangwagens waarvan een gedeelte van de lading door het trekkende voertuig wordt gedragen, vallen onder deze categorie. Elk voertuig dat aan een trekker is gekoppeld en van een vast gemonteerd werktuig is voorzien, wordt gelijkgesteld met een aanhangwagen voor de land- of bosbouw indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig ten minste 3,0 bedraagt en het voertuig niet is ontworpen om materiaal te bewerken;
61. "verwisselbare getrokken landbouw- of bosbouwmachine" : elke in de landbouw of bosbouw gebruikte inrichting die is ontworpen om door een trekker te worden getrokken en die de trekker een andere of extra functie geeft. Zij kan bovendien een laadplatform omvatten dat is ontworpen en gebouwd om de voor de uitvoering van de werkzaamheden noodzakelijke gereed-schappen en hulpstukken te dragen en om het tijdens het werk geproduceerde of benodigde materiaal tijdelijk op te slaan. Elk landbouw- of bosbouwvoertuig dat bestemd is om door een trekker te worden getrokken en van een vast gemonteerd werktuig is voorzien of voor de bewerking van materiaal is ontworpen, wordt gelijkgesteld met een verwisselbare getrokken machine, indien de verhouding tussen de totale technisch toelaatbare massa en de lege massa van dit voertuig kleiner is dan 3,0;
[4 61bis. "gedragen machine voor land- of bosbouwdoeleinden" : iedere in de landbouw of bosbouw gebruikte inrichting die niet tot de categorie R of de categorie S behoort, die ontworpen is om volledig door een landbouw- of bosbouwtrekker te worden gedragen, en die deze landbouw- of bosbouwtrekker een andere of extra functie geeft. De gedragen machine voor land- of bosbouwdoeleinden kan aan de voorzijde, de achterzijde of op een tussenpunt van de landbouw- of bosbouwtrekker los worden gemonteerd. Onder "inrichting bestemd om in zijn geheel door een landbouw- of bosbouwtrekker te worden gedragen" dient te worden begrepen : een inrichting die niet beschikt over een verticale scharnieras ten opzichte van de landbouw- of bosbouwtrekker, wanneer deze trekker op de openbare weg wordt gebruikt.]4
62. "landbouwmotor" : elk landbouw-motorvoertuig voor verschillend gebruik dat slechts één as bezit en door middel van armen wordt bestuurd door een bestuurder die normaal te voet is; sommige landbouwmotors kunnen worden uitgerust met een aanhangwagen of een getrokken landbouwwerktuig voorzien van een zitplaats;
63. "niet voor de weg bestemde mobiele machine" : elk mobiel werktuig, vervoerbare industriële uitrusting of voertuig met of zonder koetswerk, niet bestemd voor personen- of goederenvervoer over de weg, waarin een inwendige verbrandingsmotor is gemonteerd, met uitzondering van de motorvoertuigen van de categorieën L en T;
64. "voertuigen speciaal ontworpen voor het vervoer van goederen bij een geregelde temperatuur" : voertuigen van de categorieën N en O uitgerust met "geïsoleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde", "cryogeen gekoelde" of "verwarmde" vervoermiddelen;
65. "speciale vervoermiddelen voor het internationale vervoer van aan bederf onderhevige levensmiddelen (ATP)" : "geïsoleerde", "niet-mechanisch gekoelde", "mechanisch gekoelde" of verwarmde vervoermiddelen die aan de bepalingen en normen van de Overeenkomst van Genève van 1 september 1970 voldoen. Deze overeenkomst is omgezet door de wet van 11 juli 1979. Deze vervoermiddelen behoren tot de categorieën N en O;
66. "voertuigen en containers op voertuigen speciaal ontworpen voor het vervoer van dieren" : vervoermiddelen ontworpen, gebouwd, onderhouden en gebruikt om ervoor te zorgen dat de dieren geen letsel oplopen of onnodig lijden en om hun veiligheid te waarborgen. Deze vervoermiddelen moeten aan de technische voorschriften van Verordening (EG) nr. 1/2005 voldoen;
67. "voertuigen bestemd voor het vervoer van gevaarlijke goederen over de weg (ADR)" : voertuigen van de cat
[... 646 more characters]
```

### vehicle-technical-royal-decree-1968 p-14ca8b0b82b6a0e62a8c8d0c (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
De controle van de massa's en de belastingen per as van motorvoertuigen van de categorie M1 en van kampeerwagens (categorie M) wordt uitgevoerd conform bijlage II, aanhangsel bij richtlijn 95/48/EG van de Commissie van 20 september 1995 houdende aanpassing aan de technische vooruitgang van richtlijn 92/21/EEG van de Raad betreffende massa's en afmetingen van motorvoertuigen van categorie M1.
114. "laadvermogen" : het verschil tussen de technisch toelaatbare maximummassa in beladen toestand en de massa in rijklare toestand, voor zover dat de maximummassa op de grond onder elk van de assen niet hoger is dan de door de fabrikant voorziene waarde en dat de door de fabrikant voorziene minimummassa op de grond onder de vooras wordt bereikt.
Het maximumlaadvermogen kan om technische (berekening van de massaverdeling, te hoog zwaartepunt) en fysieke (ladingzekering) redenen worden beperkt.
115. "massa van de additionele belasting bij voertuigen van de categorie M1" : het verschil tussen de technisch toelaatbare massa in beladen toestand en de massa in rijklare toestand verhoogd met de massa van 75 kg vermenigvuldigd met het aantal passagierszitplaatsen (inclusief klapstoeltjes).
De massa van de additionele belasting kan de massa van de optionele uitrusting omvatten bijvoorbeeld open dak, airconditioning, koppelinrichting;
Code : e-DIV : S.1 (het aantal zitplaatsen, die van de bestuurder meegerekend)
S.2 (desgevallend, het aantal staanplaatsen).
116. "datum van eerste inverkeerstelling" :het ogenblik waarop het voertuig in nieuwe staat voor de eerste maal wordt gebruikt;
117. "datum van eerste inverkeerstelling in België" :het ogenblik waarop het voertuig voor de eerste maal in België wordt gebruikt, hetzij als voertuig in nieuwe staat, hetzij als ingevoerd voertuig in gebruikte staat;
118. "datum van opnieuw in het verkeer stellen in België" :het ogenblik waarop het voertuig opnieuw in het verkeer wordt gesteld in België na verandering van titularis of op het ogenblik waarop het voertuig, dat in België slechts tijdelijk was ingeschreven, opnieuw in het verkeer wordt gesteld onder een Belgische nummerplaat.]2
[3 119° " commercieel gebruik " : elk gebruik dat bedoeld is voor of gericht is op zakelijk of persoonlijk financieel gewin;
120° " professioneel gebruik " : elk gebruik ten behoeve van de beroepsuitoefening of de bedrijfsvoering;
121° " woon-werkverkeer " : de verplaatsing van en naar de plaats van tewerkstelling;
122° " woon-schoolverkeer " : de verplaatsing van en naar een onderwijsinstelling door studerenden;]3
[7 124° gebreken: de technische defecten of andere vormen van niet-naleving die tijdens een technische controle worden vastgesteld;
125° kleine gebreken: de gebreken die geen belangrijke gevolgen hebben voor de veiligheid van het voertuig of geen gevolgen hebben voor het milieu, en andere kleine vormen van niet-naleving;
126° grote gebreken: de gebreken die de veiligheid van het voertuig in gevaar brengen of gevolgen hebben voor het milieu, of andere weggebruikers in gevaar brengen en andere belangrijke gevallen van niet-naleving;
127° gevaarlijke gebreken: de gebreken die een direct en onmiddellijk gevaar voor de verkeersveiligheid vormen of gevolgen hebben voor het milieu;]7
[9 128° algemene verordening gegevensbescherming: verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming).]9
[5 De RD methode is een methode ontwikkeld voor de evaluatie van de remdoelmatigheid bij MTM op een leeg voertuig. In de grafiek remkracht in functie van remcilinderdruk wordt voor elke as en het voertuig de minimumcriteria, die overeenkomen met de vereiste remdoelmatigheid voor dat specifiek voertuig met zijn specifieke maximale massa's en MTM, opgesteld waaraan het opgemeten voertuig minimaal dient te voldoen.]5
```

### vehicle-technical-royal-decree-1968 p-e13cf0daeea7f09742138475 (cited by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
§ 3. Verhoudingen tussen de internationale en de nationale voertuigcategorieën :
1. categorie M1 omvat de personenauto's, de auto's voor dubbel gebruik en de minibussen;
2. categorie M2 omvat de autobussen en autocars met een maximale massa kleiner of gelijk aan 5 000 kg;
3. categorie M3 omvat de autobussen en autocars met een maximale massa boven 5 000 kg;
4. categorie N1 omvat de auto's voor dubbel gebruik ingericht voor het vervoer van goederen, de trekkers en de lichte vrachtauto's met een maximale massa kleiner of gelijk aan 3 500 kg;
5. categorie N2 omvat de vrachtwagens en de trekkers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 12 000 kg;
6. categorie N3 omvat de vrachtwagens en de trekkers met een maximale massa boven 12 000 kg;
7. categorie 01 omvat de aanhangers met een maximale massa beneden of gelijk aan 750 kg;
8. categorie 02 omvat de aanhangwagens en opleggers met een maximale massa boven 750 kg maar kleiner of gelijk aan 3 500 kg;
9. categorie 03 omvat de aanhangwagens en opleggers met een maximale massa boven 3 500 kg maar kleiner of gelijk aan 10 000 kg.
10. categorie 04 omvat de aanhangwagens en opleggers met een maximale massa boven 10 000 kg.
----------
(1)<KB 2009-04-14/22, art. 2, 040; Inwerkingtreding : 08-05-2009>
(2)<KB 2009-04-14/25, art. 2, 041; Inwerkingtreding : 29-04-2009 of later, volgens categorieën>
(3)<KB 2013-06-17/03, art. 1, 055; Inwerkingtreding : 01-07-2013>
(4)<KB 2013-07-10/38, art. 1, 056; Inwerkingtreding : 01-09-2013>
(5)<KB 2013-10-18/24, art. 1, 059; Inwerkingtreding : 05-12-2013>
(6)<BVR 2015-07-10/11, art. 1, 067; Inwerkingtreding : 04-09-2015>
(7)<BVR 2018-04-27/14, art. 2, 081; Inwerkingtreding : 20-05-2018>
(8)<BVR 2021-07-16/30, art. 2, 089; Inwerkingtreding : 18-09-2021>
```

### vehicle-technical-royal-decree-1968 p-b0f7b856825fd57740613fc3 (context by lk-ad59fc38-c3d0-4f1f-b8f1-6efda2c2a23f)

```text
(9)<BVR 2022-07-15/36, art. 1, 097; Inwerkingtreding : 01-11-2022>
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6b77611c9c1c61a287a7beb (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
Art. 5.17.3.2.11. Verplaatsbare recipiënten
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
Subafdeling 5.17.3.3. Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7e14369cc7bc93d5aa8a9f22 (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
Art. 5.17.3.3.1. §1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c2484522f6c12f1560a8a565 (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-61d820967dd0edbe4959f799 (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
“;
e) vanaf 1 juni 2015 wordt in punt 2° het punt q) opgeheven;
f) vanaf 1 juni 2015 worden in punt 2°, v), de woorden “samengeperste, vloeibaar gemaakte of in oplossing gehouden” vervangen door het woord “gevaarlijke”;
13° in de rubriek 16 worden de volgende wijzigingen aangebracht:
a) de hoofding “Gassen” wordt vanaf 1 juni 2015 vervangen door de hoofding “Behandelen van gassen”;
b) de rubriek 16.4 wordt vanaf 1 juni 2015 vervangen door wat volgt:
“
16.4. | Inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van deze vermeld in rubriek 16.9., met:
1° | gevaarlijke gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | | J
2° | andere dan gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meerdere van de gevarenpictogrammen GHS01 t.e.m. GHS09, als etiketteringselement op het etiket, of b) het voorkomen van een of meerdere van de gevarenpictogrammen GHS01 t.e.m. GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
“;
c) de rubriek 16.7 wordt vanaf 1 juni 2015 opgeheven;
d) de rubriek 16.8 wordt vanaf 1 juni 2015 opgeheven;
e) rubriek 16.9 wordt vervangen door wat volgt:
“
Rubriek | Omschrijving en Subrubrieken | Klasse | Bemer- kingen | Coördi- nator | Audit | Jaar- verslag | Vlarebo
16.9. | Aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a47ca30f97fa288a2a5867a6 (cited by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2 | A
3° | van meer dan 10.000 m³ | 1 | | A | E
b) | Ondergrondse aangelegde opslagplaatsen van aardgas | 1 | E,N | A | E | J
c) | Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | Niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met. 3.000 l | 2A
e) | Inrichtingen voor de bevoorrading van motorvoertuigen met aardgas, andere dan deze vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B
f) | Commerciële winning van aardgas wanneer de gewonnen hoeveelheid meer dan 500.000 m³ aardgas per dag bedraagt | 1 | E,N | A | E | J
g) | Winning van andere dan in rubriek 16.9, f) vermelde gasvormige koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | E | J
“;
f) in de rubriek 16.12.2 wordt in de kolom “Jaarverslag” de letter “J” toegevoegd;
14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:
“
17. | Gevaarlijke producten Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd, de stoffen en mengsels zoals bedoeld in de CLP-verordening. Als uitzondering hierop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht echter steeds onder deze rubriek. Deze aerosolen worden alleen ingedeeld in rubriek 17.1.1. en in voorkomend geval ook in rubriek 17.2. Met uitzondering van rubriek 17.2. vallen onder de toepassing van deze rubriek alleen die gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn van een gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van één of meerdere van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket, of b) het voorkomen van één of meerdere van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Uitgesloten van deze rubriek zijn de opslagplaatsen die vallen onder een van de volgende rubrieken: 1) rubriek 15.5. 2) rubriek 19.8. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door meerdere gevarenpictogrammen, geldt in rubriek 17.3. een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02 worden ingedeeld in rubriek 6.4. in plaats van in rubriek 17.3. De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet vervallen verkavelingsvergunning. Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “industriegebied” de categorie van gebiedsaanduiding “bedrijvigheid” verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen: - | specifiek regionaal bedrijventerrein voor kantoren; - | specifiek regionaal bedrijventerrein voor kleinhandel; - | buffer voor bedrijventerreinen
17.1. | Opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | Opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijke netto inhoud van:
| | 1° 300 liter tot en met 3000 liter | 3
| | 2° meer dan 3000 liter tot en met 30.000 liter | 2 | T
| | 3° meer dan 30.000 liter | 1 | T | B
17.1.2. | Opslagplaatsen voor gevaarlijke gassen met uitzondering van de opslagplaatsen vermeld in rubriek 17.1.1.
17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten dienen te worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen worden eveneens niet meegeteld, wanneer het waterinhoudsvermogen van het recipiënt of van de aangeschakelde flessenbatterij minder dan 300 liter bedraagt
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f219cb895a697ce6b8ba942a (context by lk-ae0bc4f1-359c-4106-be16-b08ea012be19)

```text
| 1° 300 liter tot en met 1000 liter | 3
| 2° meer dan 1000 liter tot en met 10.000 liter | 2 | T
| 3° meer dan 10.000 liter | 1 | T | B
| 17.1.2.2. | Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd deze van drukvaten deeluitmakend van compressoren en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
| | 1° tot en met 3000 liter | 3
| | 2° van meer dan 3000 liter tot en met 10.000 liter | 2 | T
| | 3° van meer dan 10.000 liter | 1 | T | B
17.2. | Inrichtingen met risico’s voor zware ongevallen waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 actueel?betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken):
| 17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 6, delen 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel als vermeld in noot 4 bij bijlage 6, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | P | J | B
| 17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 6, delen 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel als vermeld in noot 4 bij bijlage 6, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | P | J | B
17.3. | Opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van deze vermeld in rubriek 17.1., 17.4. en rubriek 48. Opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Deze titel geeft een eerste indicatie van de draagwijdte van de subrubriek maar moet steeds nader gespecificeerd worden aan de hand van het betrokken gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | Ontploffingsgevaarlijke vloeistoffen en vaste stoffen. Opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering gekenmerkt door het gevarenpictogram GHS01 ( ) met een gezamenlijke opslagcapaciteit van:
| | 1° 10 kg tot en met 100 kg | 3
| | 2° meer dan 100 kg tot en met 1 ton | 2 | | | | | A
| | 3° meer dan 1 ton | 1 | G | B | P | J | B
17.3.2. | Brandgevaarlijke vloeistoffen en vaste stoffen. Opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 ( )
| 17.3.2.1. | Ontvlambare vloeistoffen van gevarencategorie 3
| | 17.3.2.1.1. Gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
| | 1° a) 5 ton tot en met 20 ton als de inrichting behoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| | b) 100 kg tot en met 20 ton voor andere inrichtingen dan vermeld in punt a | 3
```

### flemish-vlarem-ii-1995 p-8c69e1ba40654eceb8de26d0 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.7. (vanaf 2014-10-04)
In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de opvulling en opvullingswijze;
4° een inschatting van de oorzaak van de instabiliteit;
5° een stabiliteitsstudie;
6° een overzicht van de reeds genomen maatregelen;
7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema.
```

### flemish-vlarem-ii-1995 p-f5025b86828b8bc26ada89cd (cited by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.8. (vanaf 2014-10-04)
De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-761c97529836f50aeaa36eec (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.62.2.1. (vanaf 2014-10-04)
De aquacultuuractiviteit wordt bedreven in een aquatisch systeem met waterrecirculatie, waaruit de lozingen pas na zeving, filtering of percolatie, en behandeling, in contact komen met open water, om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8c48c52a0c5710a55f9097e9 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.7. (vanaf 2014-10-04)
In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de opvulling en opvullingswijze;
4° een inschatting van de oorzaak van de instabiliteit;
5° een stabiliteitsstudie;
6° een overzicht van de reeds genomen maatregelen;
7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2632466ea169a8367c4455bb (cited by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.8. (vanaf 2014-10-04)
De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c8cb22323bf10d255800f982 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.62.2.1. (vanaf 2014-10-04)
De aquacultuuractiviteit wordt bedreven in een aquatisch systeem met waterrecirculatie, waaruit de lozingen pas na zeving, filtering of percolatie, en behandeling, in contact komen met open water, om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-88e819f3bbeb143290e03574 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
5.17.4.1.14. (01/06/2015 - ...)
5.17.4.1.15.
5.17.4.1.15. (23/02/2017 - ...)
5.17.4.1.16.
5.17.4.1.16. (01/01/2025 - ...)
5.17.4.1.17.
5.17.4.1.17. (01/01/2025 - ...)
5.17.4.1.18.
5.17.4.1.18. (23/02/2017 - ...)
5.17.4.1.19.
5.17.4.1.19. (01/06/2015 - ...)
5.17.4.1.20.
5.17.4.1.20. (01/06/2015 - ...)
5.17.4.1.21.
5.17.4.1.21. (01/01/2025 - ...)
[Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.2.1.
5.17.4.2.1. (01/06/2015 - ...)
5.17.4.2.2.
5.17.4.2.2. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-c4cb2363e2a5488d89690daa (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-b284926b546801ce1f27dda8 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.4.3.3. (vanaf )
Omheining
```

### flemish-vlarem-ii-1995 p-1ed03c5cc9766e97797175b3 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen.
```

### flemish-vlarem-ii-1995 p-141d075708fe6a7a8c356640 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 2. Aan al de toegangen tot de in § 1 bedoelde zone zijn op zichtbare wijze berichten aangeplakt betreffende het verbod te roken of vuur te maken en het verbod er binnen te treden zonder dienstredenen. Voormelde toegangen zijn voorzien van deuren die buiten de exploitatie-uren op slot zijn.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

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

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-da0bde13ea778195a906182b (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
a) het type van de in- of uitwendige bescherming tegen corrosie die aangebracht zal worden, samen met de technische richtlijnen hieromtrent;
b) de oppervlaktetoestand van de houder voor de bekleding aangebracht is;
c) de compatibiliteit van de uitwendige bescherming met de kathodische bescherming (als dat van toepassing is);
d) de methode waarop de kwaliteit van aanhechting en de dikte van de bekleding wordt onderzocht;
14° de mogelijke wijzen van verankering van de houder boven of onder de grond (als dat van toepassing is);
15° de naam van de derde partijen die bepaalde productiestappen (inclusief kwaliteitscontroles als dat van toepassing is) uitvoeren. Een geschreven instructie/procedure, opgesteld door de derde partij, wordt bijgevoegd;
16° een overzicht en beschrijving van alle testen en de resultaten van de controles, uitgevoerd volgens de normvereisten;
17° een voorbeeld van de kenplaat volgens punt 4.3;
18° een kopie van het model van de handleiding in het Nederlands, die ten minste de volgende informatie bevat:
a) het verslag van de keuring door de deskundige;
b) de transport-, plaatsings-, montage- en onderhoudsvoorschriften;
c) een peiltabel;
d) het constructieplan.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van constructie over tot de controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles van de houder:
1° de visuele controle;
2° de controle van de onderzoeken en proeven en de eigen metingen volgens de constructiecode (als dat van toepassing is);
3° de controle van de materiaalcertificaten;
```

### flemish-vlarem-ii-1995 p-b963a2e0f165614e34f7f6c2 (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
4° de controle van de lasmaterialen en lasserskwalificaties;
5° de diktemetingen;
6° de maatcontrole (met onder meer ovaliteit, peaking, bending, aansluitingen);
7° de dichtheidscontrole (of eventueel weerstandsproef);
8° voor houders met een bekleding: de oppervlaktetoestand van de houder vóór de bekleding is aangebracht;
9° voor houders met een bekleding: de toestand van de bekleding (hechting, gladheid, visueel aspect, diëlektrische metingen, controle van de instructie op conformiteit met de technische documentatie van de constructeur);
10° de kenplaat volgens punt 4.3.
De deskundige stelt een gedetailleerd verslag op dat alle informatie bevat over de controles, de resultaten van de door de deskundige uitgevoerde metingen en controles, de locatie en de datum van de uitgevoerde controles, de eigen controles van de constructeur en het geldigheidsgebied van de houder. Die metingen en controles zijn traceerbaar. Het verslag wordt ondertekend door de deskundige. Het verslag van de deskundige geldt als verklaring van conformiteit van de houder.
2.3. Bijkomende bepalingen
2.3.1. De controle op de bouw na wijziging van bestemming van een gebouwde houder
Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde
houder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen.
Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur.
2.3.2. Controle op de bouw van een herstelling of wijziging aan de constructie van een houder
Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant.
Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw.
```

### flemish-vlarem-ii-1995 p-724aea24b1ab0d0541fd04fe (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
2.3.3. De controle op de bouw van op de werf gebouwde of geassembleerde houder
De controle op de bouw behelst een volledig bouwtoezicht tijdens de constructie volgens de bepalingen van de gevolgde constructiecode. Daarnaast wordt het uitvoeringsdossier samengesteld en de controle op de bouw uitgevoerd zoals aangegeven onder punt 2.1 en 2.2. Een finaal dichtheidsonderzoek op de werf volgens de gebruikte constructiecode, na voltooiing van de constructie, maakt deel uit van de controle op de bouw. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
2.3.4. Houders die ingevoerd zijn in het Vlaamse Gewest
Indien de exploitant gebruik maakt van een ingevoerde houder, voldoet deze aan de bepalingen van deze bijlage.
Het uitvoeringsdossier wordt samengesteld en de controle op de bouw wordt uitgevoerd zoals aangegeven onder punt 2.1 en 2.2.
De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
Alle documenten die bestemd zijn voor de exploitant (de handleiding en de kenplaat volgens punt 4.3), worden in het Nederlands opgesteld. De andere elementen in het uitvoeringsdossier worden aangeleverd in het Nederlands, Frans, Engels of Duits.
Alle verslagen van controles van afzonderlijk gebouwde houders worden opgesteld in het Nederlands. Het is toegestaan vertalingen daarvan te maken. Vertalingen zijn altijd ondergeschikt aan de Nederlandstalige brontekst.
3. Controle van in serie gebouwde houders
De controle van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
3.1. De initiële controle van een prototypehouder
3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van de prototypehouder Per model bevat het uitvoeringsdossier ten minste het volgende:
1° de naam en het adres van de constructielocatie;
2° het geldigheidsgebied van het model van de houder waarvoor de aanvraag ingediend wordt:
a) de gekozen constructiecode;
b) het type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, het type bodem en dak, het type ondersteuning, boven- of ondergronds);
c) de toegelaten totale afmetingen;
d) het minimale / maximale nominale waterinhoudsvermogen;
e) het materiaal;
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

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

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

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

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

