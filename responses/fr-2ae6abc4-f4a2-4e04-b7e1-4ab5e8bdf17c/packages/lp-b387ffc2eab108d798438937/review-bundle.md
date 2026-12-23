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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
 }
]
```

## lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21

- inputSha256: `4ec4397eeb0627af0a69451f6ee1027944c1fd7a813d98443a7edb47cc65c003`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21","kind":"exception","title":"VLAREM II arts. 5.6.1.2.12 §§ 1-2 and 6 and 5.17.4.2.12 §§ 1-2 and 6 (underground tanks that became classified on 1 June 2015, versions from 1 January 2025): for tanks not classified before 1 June 2015 and classified from that date in rubric 6.4 (flammable liquids) or rubric 17.2 or 17.3 (dangerous substances), the distance, prohibition and separation-distance rules and the construction and installation rules for tanks, pipes, filling point and filling place do not apply; the first general inspection and, for certain buried metal tanks, a corrosivity study were due by 1 June 2016 in water-catchment areas and protection zones and 1 June 2018 elsewhere, and the tanks had to be equipped with overfill protection, leak detection (small tanks exempt under § 3) and cathodic protection by the same dates; the same transition applies to stricter conditions for tanks permitted before 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.\nVoor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;\n3° de kathodische bescherming die voldoet aan dit hoofdstuk."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;\n3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2."}],"actor":{"text":"Operator of an underground tank that was not classified before 1 June 2015 and became classified from that date in rubric 6.4 or in rubric 17.2 or 17.3.","evidenceIds":["e2","e6"]},"action":{"text":"Is exempt from the distance, prohibition and separation-distance rules and the construction and installation rules for the tank, pipes, filling point and filling place, but had to have a first general inspection (and corrosivity study for certain buried metal tanks) and to have overfill protection, leak detection and cathodic protection fitted by the transition dates.","evidenceIds":["e2","e3","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"The corrosivity study covers buried metal tanks with an individual water capacity of 10,000 l or more (dangerous liquids: 5,000 l or more, group 2 from 10,000 l) and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II or near electrical conductors where significant stray currents may be present.","evidenceIds":["e7","e11"]}],"exceptions":[{"text":"For tanks already permitted on 1 June 2015 (or with an application or notice of small change filed before that date) under former rubric 17.2 or 17.3 that became subject to stricter conditions from that date, the same transition applies to the stricter conditions, without prejudice to special permit conditions.","evidenceIds":["e4","e10"]}],"timing":[{"text":"By 1 June 2016 for tanks in water-catchment areas or protection zones and 1 June 2018 elsewhere; the tanks could stay in use pending the first general inspection.","evidenceIds":["e3","e7","e8","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.12 and 5.17.4.2.12 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Context read but not quoted: § 3 of both articles (no leak-detection system required for small tanks, covered by lk-da869569-47a9-4349-a4ba-d0e85838fd20) and §§ 4-5 of both articles (replacement tanks meet all rules except distance, prohibition and separation-distance rules; these tanks count as existing tanks at permit renewal). All transition dates are in the past.","1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage; the old and new rubric texts were not read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-99725d9a-a75f-4ef8-b593-52e9f5f94850

- inputSha256: `2e2a8b0c6582ea3921c8e7768da7571a7527e87cd8f414e992d2d9e0cbbec08a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.8 § 3 and 5.17.4.2.8 § 3 (underground tanks, versions from 1 January 2025): outside water-catchment areas and protection zones the inspection intervals may be deviated from when a control method recognised by the environmental-permit division estimates the tank's condition and remaining minimum service life; tanks are permanently taken out of service under arts. 5.6.1.2.13 or 5.17.4.2.13 on the earlier of the end of the calculated or expected service life under annex 5.17.2 and the end of the remaining minimum service life, unless the expert extends the service life with an accepted control method and issues a certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the expert performing the inspection.","evidenceIds":["e3","e4","e7"]},"action":{"text":"Takes the tank permanently out of service on the first of the dates on which its calculated or expected service life or its remaining minimum service life expires.","evidenceIds":["e3","e7"]},"conditions":[{"text":"The remaining minimum service life is determined with the control method of § 2, third subparagraph, 6°.","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be deviated from when a control method estimating the tank's quality state and remaining minimum service life is used, recognised by the environmental-permit division with criteria for the maximum re-inspection term, and shown to serve as basis for preventing environmental damage.","evidenceIds":["e2","e6"]},{"text":"The service life may be extended after it has been reached if an accepted control method is used; the expert draws up a certificate of extension, and the tank is taken out of service when the extended life ends.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The service life comes from the annex 5.17.2 construction documents, which apply to tanks built from 1 January 2025; how this paragraph applies to older tanks without a stated service life was not established.","Decommissioning itself (emptying, cleaning and removal within 36 months) is covered by the proposition on arts. 5.6.1.2.13 and 5.17.4.2.13.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-998c645f-8679-4893-ae9b-40f341935d1b

- inputSha256: `25490524b8edcab21885dc6f5a3e304d5b99e2c01879c7d47e7398a47e3209e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8715f897616a558e7d5273fd (cited), flemish-vlarem-ii-1995/p-adee974d881f76337baa10bc (cited), flemish-vlarem-ii-1995/p-711b080b97a75dabf60a47c5 (cited), flemish-vlarem-ii-1995/p-3458083146227f9fa471b1ee (cited), flemish-vlarem-ii-1995/p-3f631e0c1fc312888cde6236 (context), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-998c645f-8679-4893-ae9b-40f341935d1b","kind":"obligation","title":"VLAREM II annex 5.28, chapter IV (version from 1 October 2019): covers on slurry stores; headed 'recommendations', but art. 5.28.2.3, § 2, b) and art. 5.28.4.3, § 2 require the cover to follow chapter IV or another code of good practice accepted by the Environment department","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"20 jaar voor een betonnen, metalen en houten afdekking;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store fully covered; the builder of the cover carries out the code.","evidenceIds":["e7","e8","e10","e9","e11"]},"action":{"text":"Unless another code of good practice accepted by the Environment department is used, make the cover according to chapter IV: fit it fully to the edges of the store, give a fixed non-floating cover at least two manholes of 600 x 600 mm, put a removable grid in manholes and openings above 200 x 200 mm against falls, and prevent gas build-up under one-piece floating covers.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Chapter IV is headed 'recommendations', but art. 5.28.2.3, § 2, b) (slurry stores, subrubric 28.2) and art. 5.28.4.3, § 2, second paragraph (other liquid fertilisers, rubric 28.4) require the cover to be made according to chapter 4 or another code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e6","e7","e8","e10","e9","e11"]},{"text":"Manhole and grid rules apply to fixed non-floating covers.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For stores of effluents with a low ammoniacal-nitrogen content from manure-treatment or manure-processing installations, the environmental permit may depart from the covering rule.","evidenceIds":["e12"]},{"text":"Another code of good practice may replace chapter IV if the Environment department competent for the environmental permit accepts it.","evidenceIds":["e10","e11"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"timing":[{"text":"For stores of other liquid fertilisers in installations permitted before 1 October 2019, the art. 5.28.4.3, § 2 obligations apply from 1 October 2022.","evidenceIds":["e13"]}],"quantities":[{"text":"Minimum service life 20 years for concrete, metal and timber covers.","evidenceIds":["e1"]},{"text":"At least two manholes of at least 600 x 600 mm.","evidenceIds":["e3"]}],"limitations":["How chapter IV binds: it is headed 'Aanbevelingen' (recommendations) and has no force of its own. The articles make it the default code: the cover must follow chapter 4 'of enige andere code van goede praktijk' accepted by the Environment department. So its items bind an operator who has no other accepted code; they are neither a mere recommendation nor the only lawful design. Art. 5.28.2.3, § 9 applies § 2, b) to slurry stores that already existed from 1 January 1998. A contractor is bound only through the operator's order.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9cd28853-c75b-4549-afb9-80cfaa43d862

- inputSha256: `4d477cd34860cbdae41ac5bc3804e5135299eb188bb839f94c11915d741b3575`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9ad4c0e03def92fc80a4129 (context), flemish-vlarem-ii-1995/p-e40b3557afd0d58a870c6e6c (cited), flemish-vlarem-ii-1995/p-db9ae63b00a7360ee7fd3eb8 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-ff39217d0905ae791997a65a (context), flemish-vlarem-ii-1995/p-33cbefc39387747fd40c7c27 (cited), flemish-vlarem-ii-1995/p-16cd58c776c10ba4dccb326a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9cd28853-c75b-4549-afb9-80cfaa43d862","kind":"obligation","title":"VLAREM II art. 4.1.2.1 § 1 (version from 23 February 2017): the operator must, as a normally careful person, always apply the best available techniques to protect people and the environment, both in treating emissions and in source measures (production techniques, raw materials, energy), taking into account the criteria of annex 3.3; the duty also covers changes to classified installations and activities that are not themselves subject to a permit or notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"BIJLAGE 3.3. (vanaf 2026-11-03)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval;"}],"actor":{"text":"The operator (exploitant) of a classified installation or activity.","evidenceIds":["e1","e5"]},"action":{"text":"Always applies the best available techniques (BBT) to protect people and the environment, in emission treatment and in source measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"BAT is determined taking into account the criteria of annex 3.3 (version from 3 November 2026), among them low-waste techniques, less hazardous substances, recovery and recycling, the time needed to switch to a better technique, and the consumption of raw materials, water and resources, re-use and decarbonisation.","evidenceIds":["e3","e6","e7","e8","e9"]},{"text":"The duty also applies to changes to classified installations and to activities that are not themselves subject to a permit or notification.","evidenceIds":["e4"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-e40b3557afd0d58a870c6e6c; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.2.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.2.1 and art. 3.1.1 (both from 23 February 2017) and of annex 3.3 (from 3 November 2026) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.2.1 or art. 3.1.1. Annex 3.3 in the version from 3 November 2026 is the result of art. 43 of the industrial-emissions decree: it replaced point 2° (now 'minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen'), point 9° (now including water, resource efficiency, re-use and decarbonisation) and point 10° (now including biodiversity), inserted digital tools in point 5° and human health in point 11°; quotes e7 and e8 therefore show wording that applies only from 3 November 2026, while point 3° (e9) is unchanged. Art. 3 of the same decree reinserts art. 1.2.2.2, under which the Flemish minister may allow a temporary deviation of at most thirty months from, among others, art. 4.1.2.1 § 1 to test emerging techniques; that exception is not quoted here and is unlikely to concern a construction company. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 193 (p-e18544ee845983c37a204d39) replaces 'van bijlage 18 van titel I van het VLAREM' by 'van bijlage 3.3' in art. 4.1.2.1 § 1 (quote e3) and 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 2, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 3.3 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.2.1 were not traced in the archive, so that wording still rests on Codex.","Scope follows art. 3.1.1 § 1: parts 3 to 5 apply to classified installations or activities; the phrase 'activities that are not themselves subject to a permit or notification' is read here as activities of such an installation; this reading was not verified. Phase 2 (9 December 2026): annex 3.3 (twelve criteria, p-33cbefc39387747fd40c7c27) was read; its version applies only from 3 November 2026; what changed then is set out in the force limitation (round 3). § 2 of the article was not read.","For Flie: an open, general duty; nothing for Flie to compute. It may justify keeping the company's own environmental measures as documents.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8

- inputSha256: `ec475da61284a8ec93cd6633b5a74d593e0eb5cde21721f3efd36f495214ab3b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fd25ec58702a07f81cbcd5ef (context), flemish-vlarem-ii-1995/p-f4aec2381511715f1ff53368 (cited), flemish-vlarem-ii-1995/p-7e631734c5de845c07153c18 (cited), flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8","kind":"obligation","title":"VLAREM II arts. 4.1.3.2 and 4.1.3.3, nuisance: the operator of a classified installation takes, as a normally careful person, all necessary measures not to cause nuisance to the neighbourhood by odour, smoke, dust, noise, vibration, non-ionising radiation, light and the like, and when nuisance occurs takes the necessary measures immediately to remedy it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4aec2381511715f1ff53368","versionStart":"2013-09-20","quote":"treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e631734c5de845c07153c18","versionStart":"2013-09-20","quote":"Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen."}],"actor":{"text":"The operator of a classified installation or activity in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Prevents nuisance to the neighbourhood and, when nuisance occurs, immediately takes the measures needed to remedy it.","evidenceIds":["e1","e2"]},"timing":[{"text":"Immediately once nuisance occurs.","evidenceIds":["e2"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-7e631734c5de845c07153c18; context passages p-f4aec2381511715f1ff53368.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 4.1.3.2 and 4.1.3.3, both from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","Art. 4.1.3.2 (context passage p-f4aec2381511715f1ff53368, same version) applies without prejudice to art. 4.1.2.1 (best available techniques, not read). Art. 4.1.3.4 (assigned passage p-854f1cd9bdea3018ad6722f7) is shown as '...' (no text) in this version. Specific noise standards are in chapter 4.5 (now archived; art. 4.5.1.1 § 1, version from 26 November 2022, makes the operator limit noise at the source and its transfer using best available techniques; arts. 4.5.3.1 and 4.5.4.1 are proposed in lk-1e9b9015 and lk-6e554dd8) and in sectoral chapters.","For Flie: a nuisance complaint about a depot or site installation could be recorded as an incident with the measures taken and their time; Flie must not judge whether a nuisance exists.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9f96830e-4058-4c61-adb4-f1f971ec429d

- inputSha256: `a3ed3cde4c37ab10a98dff17aa9944f4c386fa7ac376aa1a2f4bbf902c206788`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (context), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (cited), flemish-vlarem-ii-1995/p-1cda99383119161eb8159d99 (cited), flemish-vlarem-ii-1995/p-36fccfbded8b75a318dcee6c (context), flemish-vlarem-ii-1995/p-29eaa3b43345d0b0294f3119 (context), flemish-vlarem-ii-1995/p-71a92fa3d8172b7163529041 (cited), flemish-vlarem-ii-1995/p-01d658f061977259ea56b412 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","kind":"obligation","title":"VLAREM II art. 5.2.1.5 §§ 1, 2 and 5: unless the environmental permit provides otherwise, a waste-processing installation has at its entrance a sign of at least 1 m² naming the installation, the operator with address and telephone, 'vergund tot ...', opening hours, the supervising authority and the fire brigade number (not when it only processes waste from its own activities); it is closed to unauthorised persons with a fence of about two metres and gates locked outside opening hours; and a green screen at least 5 m wide of native shrubs and trees runs along its edges","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"1° de aard van de inrichting;\n2° de naam, het adres en het telefoonnummer van de exploitant;\n3° de vervaldatum van de vergunning: \"vergund tot ...\";\n4° de normale openingsuren;\n5° het adres en het telefoonnummer van de toezichthoudende overheid;\n6° bij brand of onheil: telefoonnummer brandweer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e1","e3","e5","e8"]},"action":{"text":"Place an entrance sign with the listed particulars, fence the installation and lock its gates outside opening hours, keep the truck entrance wide enough for safe traffic, and plant a green screen along the edges.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Gates are open only under supervision of the operator or an authorised representative.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the sign, the fence and the green screen.","evidenceIds":["e1","e3","e5"]},{"text":"No sign is required when the installation only processes waste from the operator's own activities.","evidenceIds":["e1"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e9"]},{"text":"The conditions on fitting-out and infrastructure do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced.","evidenceIds":["e10"]}],"timing":[{"text":"For a new installation the green screen is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season after operation starts.","evidenceIds":["e6"]}],"quantities":[{"text":"Sign of at least 1 m²; fence about two metres high; green screen at least 5 m wide.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Art. 5.2.2.1.4 § 3 (in this batch) disapplies § 2 and § 5 for mini recycling parks; other subsections of chapter 5.2 may contain further derogations that were not all read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa

- inputSha256: `e1220af867efa5824275a3665f58021507fbc351a9b5416665ce012eba697219`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (cited), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa","kind":"obligation","title":"VLAREM II art. 6.5.2.2 (private heating-oil storage, above-ground tanks, version from 1 January 2025): tanks are placed in or above a bund, except double-walled tanks and prefabricated constructions of art. 6.5.2.1 with a permanent leak-detection system meeting annex 5.17.3; the bund contains only the tank and its fittings, only operating pipes pass through it and only above the level reached when it holds the tanks' full nominal capacity, rainwater is removed regularly without pollution, and the bund must always be able to hold the tanks' total maximum content","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"ART. 6.5.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"De houders dienen in of boven een inkuiping geplaatst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Owner or user of a private above-ground heating-oil storage installation, and its installer.","evidenceIds":["e2","e6"]},"action":{"text":"Places the tanks in or above a bund that contains only the tank and fittings and can always hold the total maximum content of the tanks in it.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Only the pipes needed to operate the tank may pass through the bund, above the level reached if the bund held the tanks' total nominal content.","evidenceIds":["e4"]},{"text":"Rainwater that can collect in the bund is removed regularly without polluting the environment.","evidenceIds":["e5"]}],"exceptions":[{"text":"Double-walled tanks and prefabricated constructions referred to in art. 6.5.2.1 need no bund if they have a permanent leak-detection system meeting annex 5.17.3.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.2.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The admissible above-ground tank types (art. 6.5.2.1) are covered by lk-910f502f-5d67-4930-a03c-85dcdc6a481b.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9ffc0684-fd0c-4a10-bae5-292064a064e5

- inputSha256: `3522bd7364a914288db44f5dfb2233c61d6a206ee6e391a12c361b48de4d171b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context), flemish-vlarem-ii-1995/p-bfe8dc70fffdc298a6196367 (cited), flemish-vlarem-ii-1995/p-ffea21c4d6ecc23a912af8b6 (cited), flemish-vlarem-ii-1995/p-a9d58308e31938b5d26883c2 (cited), flemish-vlarem-ii-1995/p-a42832eb7d0ba2c6af4cd9d1 (cited), flemish-vlarem-ii-1995/p-9e2521cb198e07ef999e8b63 (cited), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (cited), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context), flemish-vlarem-ii-1995/p-5bc4d086a961c963c02852d6 (cited), flemish-vlarem-ii-1995/p-ae73106a0ead3f8fcaf584de (cited), flemish-vlarem-ii-1995/p-bf9610b2484b7f64d96050c4 (context), flemish-vlarem-ii-1995/p-012134435d7e24cba1f99a22 (context), flemish-vlarem-ii-1995/p-35c8dbd653b321e47cb0392e (cited), flemish-vlarem-ii-1995/p-54d653da8be10204fbb416a2 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ffc0684-fd0c-4a10-bae5-292064a064e5","kind":"obligation","title":"Environmental expert's certificate for gas installations and stores (VLAREM II art. 5.17.3.1.9 and art. 5.16.1.9): the certificate lists the checks and tests the expert performed, states unambiguously whether the installation meets the sectoral and special permit conditions and whether its layout or use endangers its proper operation, says for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply, and sets the date of the next examination; the installation may be used only if the certificate shows safe operation or shortcomings are being remedied within the term; the operator keeps each certificate until that of the second following examination is available; any repair, modification or welding on a gas tank subject to expert examinations needs the expert's prior written consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bfe8dc70fffdc298a6196367","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9d58308e31938b5d26883c2","versionStart":"2015-06-01","quote":"§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a42832eb7d0ba2c6af4cd9d1","versionStart":"2015-06-01","quote":"mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e2521cb198e07ef999e8b63","versionStart":"2015-06-01","quote":"§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bc4d086a961c963c02852d6","versionStart":"2014-10-04","quote":"ART. 5.16.1.9. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35c8dbd653b321e47cb0392e","versionStart":"2014-10-04","quote":"moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0431ce45c05a7db852e35005","versionStart":"2015-06-01","quote":"wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of a gas-handling installation (chapter 5.16), and the environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e9"]},"action":{"text":"Uses the installation only on a certificate of the expert that shows proper and safe operation (or with shortcomings remedied within the term set), keeps the certificates, and obtains the expert's prior written consent for repairs, modifications or welding on a gas tank.","evidenceIds":["e7","e6","e8"]},"conditions":[{"text":"The certificate details the checks and tests the expert performed and the findings, states unambiguously whether the installation meets the sectoral conditions, special permit conditions and other safety requirements, and for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply.","evidenceIds":["e2","e3","e10","e4"]}],"timing":[{"text":"The certificate sets the term within which the installation must be examined again, within the maximum terms of the section.","evidenceIds":["e5"]},{"text":"Certificates are kept available to the inspector at least until the certificate of the second following similar examination is available.","evidenceIds":["e6"]},{"text":"For installations permitted or notified on 1 January 2009 that needed no certificate under the rules of 1 January 2008, the first examination was due by 1 January 2011 (art. 5.16.1.9 § 5; the same rule is in art. 5.17.3.1.9 § 5).","evidenceIds":["e11","e12"]},{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.16.1.9) and 1 June 2015 (art. 5.17.3.1.9).","evidenceIds":["e1","e9"]}],"limitations":["Research packages rq-79be8929fe8c0dcc36e3318e1e4949e9, rq-11ba9efd1e2caf6fe4afb1700dad08a3 (flemish-vlarem-ii-1995). Assigned passages p-35c8dbd653b321e47cb0392e, p-5bc4d086a961c963c02852d6, p-ae73106a0ead3f8fcaf584de, p-bfe8dc70fffdc298a6196367, p-ffea21c4d6ecc23a912af8b6; context passages p-9e2521cb198e07ef999e8b63, p-a42832eb7d0ba2c6af4cd9d1, p-a9d58308e31938b5d26883c2.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.9 (from 4 October 2014) and art. 5.17.3.1.9 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.9 §§ 2-5 are context passages (p-a9d58308e31938b5d26883c2, p-a42832eb7d0ba2c6af4cd9d1, p-9e2521cb198e07ef999e8b63, p-0431ce45c05a7db852e35005), not assigned to this batch; the parallel paragraphs of art. 5.16.1.9 §§ 2-4 were read. Phase 2: the content and maximum terms of the examinations (art. 5.17.3.1.8, version from 23 February 2017: at least every five years, six for vacuum-insulated tanks, LPG tanks up to 13,000 l external only, internal every twenty years above 13,000 l) are now in lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5; the LPG repair procedure and the expert's consent for modifications and welding (art. 5.17.3.3.12) are in lk-1e041aa8-6be6-4be1-8f17-9cb781c4da8a.","For Flie: the welding consent matters to a contractor's workers: welding on a gas tank subject to expert examination needs the expert's prior written consent. A work order for such a job could ask the office to attach that consent before work starts, as advice and never as a block. Certificates with their next-examination date can be stored as depot documents.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a055e6b9-683b-4583-9f2b-67a887388519

- inputSha256: `58a4b0bf51c4f53be5f393d3f40c7c357cc2eac95ff21c397fe21a207cb617a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a055e6b9-683b-4583-9f2b-67a887388519","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 1.2 (version from 3 November 2026): a store of more than 5000 kg of bitumen (aardpek), tar, asphalt, pitch and similar substances is a class 2 installation with VLAREBO letter A; temporary storage on a building site (bouwplaats) is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A"}],"actor":{"text":"A road-works or roofing contractor storing bitumen, tar, asphalt or pitch at a yard or on a building site.","evidenceIds":["e3"]},"action":{"text":"Treats a store of more than 5000 kg of such substances as a class 2 installation (VLAREBO A), but temporary storage on a building site as not classified.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The stored quantity exceeds 5000 kg.","evidenceIds":["e3"]}],"exceptions":[{"text":"Temporary storage on a building site is not classified.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 5000 kg.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","'Temporary' is not defined in this rubric; the DABM definition of temporary installations linked to a construction site (at most one year, lk-52700450-…) may guide it but its application here was not verified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07

- inputSha256: `5c69aca2c833ce9f390b7ef292a9ea6b8ff31948eaeaae640c546f2916648c86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd4d0620b084098af773fd9c (context), flemish-vlarem-ii-1995/p-a259ad0f5685d821a2f4d40b (cited), flemish-vlarem-ii-1995/p-9817acd3612c8f5e50231748 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07","kind":"obligation","title":"VLAREM II art. 6.5.4.3 (private heating-oil tanks, chapter 6.5): within one month of installing the storage installation, the recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances fixes a clearly legible, indelible green plate on the tank with its recognition number, the installation date and, for underground tanks, the latest date of the next inspection; without the plate, filling or having the tank filled is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"- zijn erkenningsnummer;\n- de datum van de plaatsing van de opslaginstallatie;\n- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld."}],"actor":{"text":"The recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances.","evidenceIds":["e1"]},"action":{"text":"Fix a clearly legible and indelible green plate on the tank showing the listed data.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg (art. 6.5.1.1, version from 1 January 2025).","evidenceIds":["e4"]},{"text":"A storage installation newly installed under chapter 6.5.","evidenceIds":["e1"]}],"timing":[{"text":"Within one month after the installation of the storage installation.","evidenceIds":["e1"]}],"quantities":[{"text":"Plate data: the technician's recognition number, the installation date and, for an underground tank, the latest date of the next inspection.","evidenceIds":["e2"]},{"text":"If the plate is missing, filling the tank or having it filled is prohibited; art. 6.5.1.5 (version from 1 January 2025) repeats that a tank with a red plate or without a plate cannot be filled.","evidenceIds":["e3","e5"]}],"limitations":["Chapter 6.5 was read at the review of 10 December 2026 (arts. 6.5.1.1 to 6.5.4.4; most articles have versions from 1 January 2025, art. 6.5.4.3 from 5 September 2016). The installation is placed under the supervision of the recognised technician or environmental expert, who also draws up the certificate (arts. 6.5.4.1 and 6.5.4.4). Which VLAREL recognition 'erkende technicus' means and the inspection intervals of the later articles are not claimed here.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-99725d9a-a75f-4ef8-b593-52e9f5f94850)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8715f897616a558e7d5273fd (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§6. Gebruik
Foliebassins en mestzakken mogen niet gebruikt worden voor de opslag van mengmest afkomstig van gevogelte.
Het gebruik van mixers om de inhoud van het foliebassin te mengen, is slechts toegelaten indien de mixer voorzien is van een beschermkooi.
HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN
```

### flemish-vlarem-ii-1995 p-adee974d881f76337baa10bc (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Algemeen
Levensduur
Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor een betonnen, metalen en houten afdekking;
10 jaar voor een folieconstructie;
10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
10 jaar voor overige types afdekking.
Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten. Openingen in de afdekking moeten tot een minimum beperkt zijn.
```

### flemish-vlarem-ii-1995 p-711b080b97a75dabf60a47c5 (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. Niet-drijvende afdekkingen
Een niet-drijvende afdekking moet bestand zijn tegen het agressieve milieu onder de afdekking.
Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn en voorzien van een voldoende draagkrachtig en duurzaam deksel, dat tegen verschuiven is beveiligd. De mangaten dienen eensdeels zo dicht mogelijk te zijn aangebracht bij een plaats waar reparatiewerkzaamheden te verwachten zijn en anderdeels zo functioneel mogelijk te zijn gesitueerd, om ventilatie vóór betreding mogelijk te maken. Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen.
De ruimte boven de mengmest of de vloeibare andere meststoffen in een opslagplaats met een niet-drijvende afdekking moet in open verbinding staan met de buitenlucht, zowel op het hoogste punt van afdekking als op één of meer plaatsen langs de rand van de opslagplaats. Mangaten mogen hiervoor dienen.
```

### flemish-vlarem-ii-1995 p-3458083146227f9fa471b1ee (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§3. Drijvende afdekkingen
Bij een afdekking met polystyreenplaten of een andere uit delen bestaande drijvende afdekking moeten de afdekkende delen aaneensluitend liggen.
In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen.
Een drijvende afdekking moet bij het vullen en ledigen van de opslagplaats vrij langs de wand kunnen bewegen.
HOOFDSTUK V REGELS VAN GOED VAKMANSCHAP VOOR OPSLAG, VULLEN EN LOSSEN VAN MINERALE MESTSTOFFEN IN GESLOTEN SILO'S IN OPEN LUCHT
```

### flemish-vlarem-ii-1995 p-3f631e0c1fc312888cde6236 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Constructieve vereisten
Alle silo's voor minerale meststoffen zijn vervaardigd uit metaal, beton of kunststof (al of niet met glasvezel versterkt polyester) of soortgelijke materialen.
De silo wordt geplaatst op een betonnen funderingsplaat.
De silo's zijn stevig verankerd op deze betonnen plaat.
De silo's zijn voorzien van een vulsysteem.
De silo's zijn voorzien van een ontluchtingspijp zodat bij aftappen geen onderdruk kan ontstaan.
De silo's zijn voorzien van een veilig toegangsluik of mangat dat bovenaan hermetisch kan worden afgesloten.
De silo's zijn brandveilig opgesteld.
De silo's die buiten staan zijn voorzien van een zonreflecterende laag als beschutting tegen de inwerking van de zonnestralen.
De silo's zijn voorzien van een degelijke afsluitklep:
goed bereikbaar;
gemakkelijk hanteerbaar om zonder probleem het openen en sluiten te waarborgen.
```

### flemish-vlarem-ii-1995 p-2c556eeecbebdf4e631b0135 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§5. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming moet de constructie van een foliebassin en van een mestzak zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-f9ad4c0e03def92fc80a4129 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 4.1.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e40b3557afd0d58a870c6e6c (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu, en dit zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer). Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen. Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn.
```

### flemish-vlarem-ii-1995 p-db9ae63b00a7360ee7fd3eb8 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-ff39217d0905ae791997a65a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
SG | 700 | 700
g) | primers | WG | 50 | 30
SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
SG | 500 | 200
```

### flemish-vlarem-ii-1995 p-33cbefc39387747fd40c7c27 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
washprimers | 780
d) | aflakken | alle types | 420
e) | apeciale aflakken | alle types | 840
(*) Met uitzondering van subcategorie a) moet het watergehalte van het gebruiksklare product buiten beschouwing worden gelaten.
noot C:
(niet opgenomen: grafiek)
BIJLAGE 1.1.2. (vanaf 2026-11-03)
...
BIJLAGE 3.3. (vanaf 2026-11-03)
BIJLAGE 3.3. - Criteria voor de bepaling van de beste beschikbare technieken
Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen; 3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval; 4° | vergelijkbare processen, apparaten of exploitatiemethoden die met succes op industriële schaal zijn beproefd; 5° | de vooruitgang van de techniek en de ontwikkeling, met inbegrip van digitale hulpmiddelen, van de wetenschappelijke kennis; 6° | de aard, de effecten en de omvang van de emissies in kwestie; 7° | de data van ingebruikneming van de nieuwe of bestaande installaties of inrichtingen; 8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie; 10° | de noodzaak de gevolgen van de emissies en de risico's voor het milieu, met inbegrip van de biodiversiteit, te voorkomen of tot een minimum te beperken; 11° | de noodzaak om ongevallen te voorkomen en de gevolgen daarvan voor het milieu en de menselijke gezondheid te beperken; 12° | informatie die gepubliceerd is door publiekrechtelijke internationale organisaties.
BIJLAGE 5.3.2. 4 (vanaf 2026-11-03)
4. Chloor (fabricatie van, door elektrolyse, door het kwik- of het diafragmaprocedé, met inbegrip van de voorbereiding en de zuivering van de pekel voor de fabricatie van chloor) (inrichtingen, vermeld in rubriek 7.11 van de indelingslijst): a) lozing in oppervlaktewater:
```

### flemish-vlarem-ii-1995 p-16cd58c776c10ba4dccb326a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 150,0 | mg/l
bezinkbare stoffen | 0,5 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 3,0 | mg/l
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
BZV | 25,0 | mg O2/l
vrije chloor | 1,0 | mg/l
AOX | 2,0 | mg Cl/l
hexachloorbenzeen (HCB):
maandgemiddelde | 1,5 | mg/l
daggemiddelde | 3,0 | mg/l
kwik
- in de pekelstroom:
- totaal kwik als daggemiddelde | 0,50 | g/ton geïnstalleerde Cl-productiecapaciteit
- in het totaal afvalwater
- bestaande bedrijven:
- maandgemiddelde | 0,05 | mg/l
- daggemiddelde | 0,20 | mg/l
```

### flemish-vlarem-ii-1995 p-fd25ec58702a07f81cbcd5ef (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 2.15.0.1. (vanaf 2013-09-20)
Overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) wordt de Europese Commissie door de bevoegde overheidsorganen, ieder voor wat hun bevoegdheid betreft, via de geëigende kanalen op de hoogte gebracht over de gevraagde informatie conform artikel 72 van deze richtlijn, met behoud van de toepassing van hoofdstuk 2.11.
```

### flemish-vlarem-ii-1995 p-f4aec2381511715f1ff53368 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.2. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.2.1. treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer.
```

### flemish-vlarem-ii-1995 p-7e631734c5de845c07153c18 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.3. (vanaf 2013-09-20)
Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen.
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-eb88769fff4a1e5d194881d9 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-1d4e18456919c84f890816a4 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1° de aard van de inrichting;
2° de naam, het adres en het telefoonnummer van de exploitant;
3° de vervaldatum van de vergunning: "vergund tot ...";
4° de normale openingsuren;
5° het adres en het telefoonnummer van de toezichthoudende overheid;
6° bij brand of onheil: telefoonnummer brandweer.
```

### flemish-vlarem-ii-1995 p-1cda99383119161eb8159d99 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 2. De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten. De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg. De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden.
```

### flemish-vlarem-ii-1995 p-36fccfbded8b75a318dcee6c (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 3. Voldoende parkeerruimte voor voertuigen wordt aangelegd.
```

### flemish-vlarem-ii-1995 p-29eaa3b43345d0b0294f3119 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 4. De breedte, de stabiliteit en het onderhoud van de wegenis is zodanig dat een veilig verkeer wordt gewaarborgd bij alle weersomstandigheden.
```

### flemish-vlarem-ii-1995 p-71a92fa3d8172b7163529041 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 5. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen. De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen. -Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit.
```

### flemish-vlarem-ii-1995 p-01d658f061977259ea56b412 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-bfe8dc70fffdc298a6196367 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.1.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ffea21c4d6ecc23a912af8b6 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§1. Het attest, vermeld in artikel 5.17.3.1.8, bevat:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat:
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling.
```

### flemish-vlarem-ii-1995 p-a9d58308e31938b5d26883c2 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-a42832eb7d0ba2c6af4cd9d1 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§3. Als volgens deze afdeling onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist zijn, mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd of indien, wanneer tekorten werden vastgesteld, de nodige maatregelen worden getroffen om de vastgestelde tekorten binnen de in het attest vastgestelde termijn te verhelpen en de in het attest vastgestelde nodige voorzorgsmaatregelen zijn getroffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen.
```

### flemish-vlarem-ii-1995 p-9e2521cb198e07ef999e8b63 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-5bc4d086a961c963c02852d6 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.9. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-ae73106a0ead3f8fcaf584de (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 1. Het attest, vermeld in artikel 5.16.1.8, bevat :
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat :
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort : of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-bf9610b2484b7f64d96050c4 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 2. De exploitant houdt elk door dit hoofdstuk voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouders en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-012134435d7e24cba1f99a22 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens dit hoofdstuk aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-35c8dbd653b321e47cb0392e (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen : met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-54d653da8be10204fbb416a2 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.2.1.2. (vanaf 2014-10-04)
Dampen, nevels en afgassen, met uitzondering van zuurstofgas, worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-a259ad0f5685d821a2f4d40b (cited by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.4.3. (vanaf 2016-09-05)
Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :
- zijn erkenningsnummer;
- de datum van de plaatsing van de opslaginstallatie;
- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-9817acd3612c8f5e50231748 (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.8.0. (vanaf 2016-09-05)
...
```

