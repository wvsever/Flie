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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at ea0fef02a5414cd3f77cf9447dc9cca70f750407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at ea0fef02a5414cd3f77cf9447dc9cca70f750407"
 }
]
```

## lk-d846880d-4e4f-487e-adf1-13cabb2cd435

- inputSha256: `9b212421ad99c1c1906b9287a88e07e240ea05f4f7899573f9d4c4f93cc073dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (cited), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d846880d-4e4f-487e-adf1-13cabb2cd435","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.4 § 8, first sentence (version from 23 February 2017), stores of flammable liquids (rubric 6.4, section 5.6.1): the products may not be stored outside the storage room intended for them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c562769709e03d36e1ee5c1","versionStart":"2017-02-23","quote":"§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4.","evidenceIds":["e1","e2"]},"action":{"text":"Store the products only in the storage room intended for them.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer between modes in ports, on quays or at railway yards, is not subject to VLAREM II; stores in ports, along quays or at railway yards intended for regularly storing such liquids for a short time are subject to it.","evidenceIds":["e3"]}],"timing":[{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016, except listed provisions applying from 1 June 2018 (among them art. 5.6.1.1.4 §§ 3 to 6, not §§ 7 and 8). Both dates have passed.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.1.1.4 from 23 February 2017 and art. 5.6.1.1.1 from 1 June 2015 with no end date; later amendments and the authentic Gazette text were not verified.","'Brandbare vloeistoffen' (art. 1.1.2, read at an earlier review, not quoted): liquids without a hazard pictogram, or liquid fuels without pictogram GHS02, with a flash point above 60 °C up to 250 °C. Petrol, and paints or solvents with a flame pictogram, fall under rubric 17 and section 5.17.4 instead (art. 5.17.4.1.5 §§ 3 and 4 holds similar rules there, not claimed here). Rubric 6.4 in the archived annex 1 (version from 3 November 2026) starts at a total storage capacity of 200 l (class 3, with an exception for less than 5 tonnes of gas oil, diesel or light heating oil at a dwelling).","'De producten' is read as the flammable liquids (and other dangerous products) of the classified store; the article does not say how a temporary working quantity outside the store, for example on a work site, is treated, and nothing is inferred.","For Flie: none on worker screens; an office checklist could mention it.","LR5 improvement 2026-12-15: split from the compound record lk-1464aa10-68ab-4407-8952-221fb8885297 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.4 §§ 7 and 8; this record states only the rule that products are stored only in the intended storage room (§ 8, first sentence).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1464aa10-68ab-4407-8952-221fb8885297","evidenceIds":["e1"],"note":"Storage-location part of the compound record. e1, e2 repeat the original's e2, e4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.1.4, Art. 5.6.1.1.1, Art. 3.2.3.3. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86

- inputSha256: `439f7e31ecadf7dcb1872df28fb386d2af16898db0900c7394a4ba4436c8e3d4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f1328fb63b2f550b740cbe3b (cited), flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (cited), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-17d982d9f9ffcef5b6650671 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.4 § 7 (version from 23 February 2017), stores of flammable liquids (rubric 6.4, section 5.6.1): in the stores and in the zones bounded by the separation distances or safety screens of annex 5.6.1, no manufacturing or other handling operation unrelated to storing and transferring the products may be carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-510ca9060287ff28d3f6c841","versionStart":"2017-02-23","quote":"§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4, and anyone carrying out operations in the store or its zones (the ban is impersonal).","evidenceIds":["e1","e2"]},"action":{"text":"Carry out no manufacturing or other handling operation that is unrelated to storing and transferring the products in the store or within the zones bounded by the separation distances or safety screens of annex 5.6.1.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e2"]},{"text":"Places: the stores themselves and the zones bounded by the separation distances or safety screens of annex 5.6.1.","evidenceIds":["e1"]},{"text":"Art. 5.6.1.1.4 § 6: unless the permit provides otherwise, the separation distances do not apply to products in laboratories, to stores below the lower limit of rubric 6.4.1, or to stores of at most 5,000 l of flammable liquids in packaging of at most 30 l; for those stores no zone bounded by separation distances arises, so only the ban in the store itself remains.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer between modes in ports, on quays or at railway yards, is not subject to VLAREM II; stores in ports, along quays or at railway yards intended for regularly storing such liquids for a short time are subject to it.","evidenceIds":["e3"]}],"timing":[{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016, except listed provisions applying from 1 June 2018 (among them art. 5.6.1.1.4 §§ 3 to 6, not §§ 7 and 8). Both dates have passed.","evidenceIds":["e6"]}],"limitations":["Force: read in the Codex copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.1.1.4 from 23 February 2017 and art. 5.6.1.1.1 from 1 June 2015 with no end date; later amendments and the authentic Gazette text were not verified.","'Brandbare vloeistoffen' (art. 1.1.2, read at an earlier review, not quoted): liquids without a hazard pictogram, or liquid fuels without pictogram GHS02, with a flash point above 60 °C up to 250 °C. Petrol, and paints or solvents with a flame pictogram, fall under rubric 17 and section 5.17.4 instead (art. 5.17.4.1.5 §§ 3 and 4 holds similar rules there, not claimed here). Rubric 6.4 in the archived annex 1 (version from 3 November 2026) starts at a total storage capacity of 200 l (class 3, with an exception for less than 5 tonnes of gas oil, diesel or light heating oil at a dwelling).","Annex 5.6.1 (separation distances) is archived separately (flemish-vlarem-ii-annex-5-6-1-2015-06-01) and was not re-read for this split; the extent of a zone in a particular depot is a question of fact.","For Flie: a work order for work at a customer's flammable-liquid store could carry an office note; Flie must not block a worker or claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-1464aa10-68ab-4407-8952-221fb8885297 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.4 §§ 7 and 8; this record states only the ban on unrelated operations in the store and its zones (§ 7). The § 6 effect on the zones (reviewer minor finding), the scope article and the art. 3.2.3.3 transition were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1464aa10-68ab-4407-8952-221fb8885297","evidenceIds":["e1"],"note":"Handling-ban part of the compound record. e1, e2 repeat the original's e1, e4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.1.4, Art. 5.6.1.1.1, Art. 3.2.3.3. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca

- inputSha256: `f1d3bf590e7ce0894d8a6e6996531cf30f8aaa90c6a416991aee1041b41c87fe`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (cited), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (context), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca","kind":"deadline","title":"VLAREM II art. 5.6.1.2.12, §§ 2 and 3 (stores of flammable liquids, rubric 6.4; version from 1 January 2025): underground tanks first classified in rubric 6.4 on 1 June 2015 had to be equipped by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them with an overfill warning or protection system under annex 5.17.7, a leak-detection system under annex 5.17.3 and cathodic protection meeting subsection 5.6.1.2; no leak-detection system is compulsory inside such zones below 5,000 l or outside them below 10,000 l individual capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;\n2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;\n3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cf67269a1f3f87ae385c2d6","versionStart":"2025-01-01","quote":"§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.\nHet lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of an underground tank holding flammable liquids that was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e4"]},"action":{"text":"Had the tank equipped with an overfill warning or protection system under annex 5.17.7, a leak-detection system under annex 5.17.3 and cathodic protection meeting subsection 5.6.1.2 by the transition dates.","evidenceIds":["e2"]},"conditions":[{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e4"]},{"text":"Alternative scope, not a cumulative condition (art. 5.6.1.2.12, § 6): tanks whose storage of flammable liquids was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in rubric 6.4 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"A leak-detection system is not compulsory for such tanks inside a water-catchment area or protection zone with an individual water capacity below 5,000 l, nor outside such zones below 10,000 l (§ 3; also stated in lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e3"]}],"timing":[{"text":"By 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them; both dates are past.","evidenceIds":["e2"]}],"quantities":[{"text":"Leak-detection thresholds: below 5,000 l inside and below 10,000 l outside water-catchment areas or protection zones.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.6.1.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","Annexes 5.17.3 and 5.17.7 and the cathodic-protection rules of subsection 5.6.1.2 were not read for this record; the text does not say whether cathodic protection was needed for non-metal tanks.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-23: split from the compound record lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined two parallel transitional articles of different sections and, within each, an ongoing exemption and dated transitional obligations; this record states the equipment deadlines of art. 5.6.1.2.12, § 2, with the leak-detection exemptions of § 3. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: the art. 5.6.1.2.12, § 6 entry is now stated as an alternative scope, not a cumulative condition, after a blind Opus initial review (claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) noted that it concerns a population different from the § 1 tanks.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21","evidenceIds":["e1"],"note":"Atomic successor of the compound record on underground tanks first classified on 1 June 2015."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.12. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d30cad33-827b-482b-991a-becb0cee16f4

- inputSha256: `8543a1145865423cbdeff3d09c1f944f703a4170ce93e9604c53f2aeaa1bdedc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (cited), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d30cad33-827b-482b-991a-becb0cee16f4","kind":"exception","title":"VLAREM II art. 5.6.1.2.12, §§ 1, first subparagraph, 4, 5 and 6 (stores of flammable liquids, rubric 6.4; version from 1 January 2025): for underground tanks holding flammable liquids that were not classified before 1 June 2015 and are classified from that date in rubric 6.4, the distance and prohibition rules, the separation distances and the provisions of section 5.6.1 on the construction and installation of the tanks, their pipes, the filling point and the filling place do not apply; a replacement tank meets all rules of the section except the distance and prohibition rules and separation distances, and at renewal of the environmental permit these tanks count as existing tanks; § 6 extends the transition to stricter conditions for certain tanks permitted before 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a611b130a66a7e094d9c46a2","versionStart":"2025-01-01","quote":"§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of an underground tank holding flammable liquids that was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e2"]},"action":{"text":"Is not bound by the distance and prohibition rules, the separation distances and the construction and installation rules of section 5.6.1 for the tank, its pipes, the filling point and the filling place.","evidenceIds":["e2"]},"conditions":[{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e2"]},{"text":"Alternative scope, not a cumulative condition (art. 5.6.1.2.12, § 6): tanks whose storage of flammable liquids was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in rubric 6.4 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"When such a tank is replaced, the new tank meets all rules of section 5.6.1 except the distance and prohibition rules and the separation distances (§ 4).","evidenceIds":["e3"]},{"text":"At renewal of the environmental permit these tanks count as existing tanks under art. 5.6.1.2.11, § 1, second subparagraph (§ 5).","evidenceIds":["e4"]}],"timing":[{"text":"An ongoing exemption, not limited in time; article version from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.6.1.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The other rules of the section (for example the inspections and equipment of §§ 1 and 2 of this article, separate records split from the same original) still apply. Art. 5.6.1.2.11 (existing tanks) was not read here.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-23: split from the compound record lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined two parallel transitional articles of different sections and, within each, an ongoing exemption and dated transitional obligations; this record states the ongoing exemption of art. 5.6.1.2.12, § 1, first subparagraph, with its §§ 4 to 6. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: the art. 5.6.1.2.12, § 6 entry is now stated as an alternative scope, not a cumulative condition, after a blind Opus initial review (claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) noted that it concerns a population different from the § 1 tanks.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-97bc7dee-4d50-4bd9-81f8-39f27c349c21","evidenceIds":["e1"],"note":"Atomic successor of the compound record on underground tanks first classified on 1 June 2015."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.12. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-717a402e-0d99-4892-babf-6faaeb108460

- inputSha256: `661b820fb8597eab7712bb9ce3d4ca3c42d398bb4e077ec3d925612fc33968f5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a3338c6e1a5a4193a5d705 (context), flemish-vlarem-ii-1995/p-bf97da3164fc5d6b797e6b03 (cited), flemish-vlarem-ii-1995/p-fe2c01143270fcbd855782fd (context), flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (cited), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (context), flemish-vlarem-ii-1995/p-ab2bf27b160356dc1da3af6d (context), flemish-vlarem-ii-1995/p-f44e99f616855a43b4e4b5c4 (cited), flemish-vlarem-ii-1995/p-f1464411fdb3e81d54f1ae06 (context), flemish-vlarem-ii-1995/p-1613b673160c454a794a27f4 (cited), flemish-vlarem-ii-1995/p-eb67fe4d13f2a5facaa8497b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-717a402e-0d99-4892-babf-6faaeb108460","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.2 § 2 and 5.6.1.3.5 § 2 (storage of flammable liquids, rubric 6.4, versions from 1 January 2025): near the filling opening and near the manhole of an underground tank, and near the filling opening and in a clearly visible place on an above-ground fixed tank, the tank number, the name or code numbers or letters of the stored flammable liquid and the tank's water capacity are marked clearly and legibly; this does not apply to stores intended exclusively for heating buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf97da3164fc5d6b797e6b03","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-201430e6108c892b7088d560","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;\n3° het waterinhoudsvermogen van de houder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-201430e6108c892b7088d560","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f44e99f616855a43b4e4b5c4","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.5. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1613b673160c454a794a27f4","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht:\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;\n3° het waterinhoudsvermogen van de houder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1613b673160c454a794a27f4","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf97da3164fc5d6b797e6b03","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.2. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f44e99f616855a43b4e4b5c4","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.5. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of a classified store of flammable liquids with underground or above-ground fixed tanks.","evidenceIds":["e2","e5"]},"action":{"text":"Marks each tank clearly and legibly with its number, the name or code of the stored flammable liquid and its water capacity.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Underground tanks: near the filling opening and near the manhole.","evidenceIds":["e2"]},{"text":"Above-ground fixed tanks: near the filling opening and in a clearly visible place on the tank.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not applicable to stores of flammable liquids intended exclusively for heating buildings.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.2 and 5.6.1.3.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 applies to classified storage of flammable liquids (rubric 6.4 of the classification list, annex 1 of VLAREM II, whose row is in this source); subsection 5.6.1.2 covers underground tanks and 5.6.1.3 above-ground tanks. Whether a company's depot tank falls under rubric 6.4 or, as a dangerous liquid, under rubric 17 and section 5.17.4 (depending on its CLP/GHS02 labelling, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4), and in which class, was not verified; the environmental permit may set other or additional conditions.","Paragraph 1 of both articles (identification plate under annex 5.17.2 next to the manhole or at the filling pipe, p-fe2c01143270fcbd855782fd and p-f1464411fdb3e81d54f1ae06) was read as context and not quoted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.2, Art. 5.6.1.3.5. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17f651a4-b99a-4f3e-96dd-804b4736964d

- inputSha256: `d3991376f44671e390c689e93215bb751be978b2aac4eb5f86ccd59c1be324e8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (cited), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17f651a4-b99a-4f3e-96dd-804b4736964d","kind":"obligation","title":"VLAREM II art. 5.6.1.2.4, §§ 3 and 4 (stores of flammable liquids, rubric 6.4, underground tanks buried directly in the ground; version from 1 January 2025): before a metal tank with an individual water capacity of 10,000 l or more and its pipes is placed inside a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present, an environmental expert in soil corrosion determines and categorises the corrosivity of the soil and backfill under annex 5.17.5 (not in extreme drought or frost), unless this was done in the last five years or cathodic protection is fitted without a study under the expert's supervision; 'corrosive' or 'highly corrosive' requires cathodic protection, 'moderately corrosive' allows corrosion monitoring with cathodic protection once a reading is more positive than -500 mV, and 'low corrosive' with adequate coating needs none; cathodic protection brings the tank, with metal pipes if needed, to -850 mV or more negative against Cu/CuSO4, at least -950 mV in anaerobic soil","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:\n1° binnen een waterwingebied of een beschermingszone type I of II, of\n2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als \"weinig corrosief\", \"matig corrosief\", \"corrosief\" of \"sterk corrosief\".\nDe bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"§4. Kathodische bescherming:\n1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;\n2° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"matig corrosief\" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;\n3° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"weinig corrosief\" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"}],"actor":{"text":"Operator of a store of flammable liquids classified under rubric 6.4 placing a metal tank directly in the ground, with an environmental expert in the discipline of soil corrosion.","evidenceIds":["e2","e7","e8"]},"action":{"text":"Has the corrosivity of the soil at the deepest point of the tank location, or of the backfill, determined and categorised as low corrosive, moderately corrosive, corrosive or highly corrosive before placement, and fits cathodic protection according to the result.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Metal tank with an individual water capacity of 10,000 l or more, with its pipes, buried directly in the ground (art. 5.6.1.2.4 governs tanks buried directly in the ground).","evidenceIds":["e2","e7"]},{"text":"The tank is placed inside a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present.","evidenceIds":["e2"]},{"text":"Result 'corrosive' or 'highly corrosive': cathodic protection is fitted; 'moderately corrosive': cathodic protection may at first be omitted, but corrosion is then monitored by permanent or periodic potential measurement and cathodic protection is fitted when a reading is more positive than -500 mV against a Cu/CuSO4 electrode; 'low corrosive' with an adequately coated tank: cathodic protection is not necessary.","evidenceIds":["e5"]},{"text":"The determination is not made in extreme drought or frost; the methods are those of annex 5.17.5.","evidenceIds":["e2","e3"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4.","evidenceIds":["e8"]}],"exceptions":[{"text":"The study may be skipped if the corrosivity of the soil and backfill was determined in the last five years, or if cathodic protection is fitted without prior study; fitting it is then supervised by a soil-corrosion expert.","evidenceIds":["e4"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in rail yards, is not subject to the decree (art. 5.6.1.1.1, § 2, first subparagraph); stores in ports, along quays or in rail yards intended for regular short-term storage of such liquids remain subject to it (second subparagraph).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Before placement of the tank; article version from 1 January 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Cathodic protection brings the whole tank surface, including metal pipes if needed, to -850 mV or more negative against a Cu/CuSO4 reference electrode, at least -950 mV in anaerobic soil; monitoring threshold -500 mV.","evidenceIds":["e5","e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.6.1.1.1 (version from 1 June 2015) and 5.6.1.2.4 (version from 1 January 2025) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","Which regime applies to a given depot tank (rubric 6.4 here, or rubric 17 and section 5.17.4 for dangerous liquids, see the parallel record split from the same original) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions. The transitional rules for existing tanks and tanks classified from 1 June 2015 (arts. 5.6.1.2.11 and 5.6.1.2.12) are not claimed.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it. The methods of annex 5.17.5 were not read.","For an excavation contractor the study is ordered by the operator; Flie could at most record that a study or cathodic-protection report exists, never assess corrosivity.","LR5 improvement 2026-12-23: split from the compound record lk-93946c7d-d159-46d1-a9a9-631850f6efca, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined two articles of different sections with different scopes and thresholds and applied the § 4 cathodic-protection rules of one article to both; this record states art. 5.6.1.2.4, §§ 3 and 4 (rubric 6.4), quoting its own § 4. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b (package lp-a537b261eb8ca02ef7184274), the transport exclusion of art. 5.6.1.1.1, § 2 and its second-subparagraph counter-exception are added with quotations (version from 1 June 2015). The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93946c7d-d159-46d1-a9a9-631850f6efca","evidenceIds":["e1"],"note":"Atomic successor of the compound record on the soil-corrosivity study and cathodic protection for directly buried metal tanks."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e12"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.4, Art. 5.6.1.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7

- inputSha256: `16d62222c117d0a8c6c88669ec8517de0d763315515f78009b34555f802ea8d8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-3b02e6b8ff43423a5e982793 (cited), flemish-vlarem-ii-1995/p-4574510b363dd9071d29964f (cited), flemish-vlarem-ii-1995/p-04422146e65b6097f298c58c (context), flemish-vlarem-ii-1995/p-6dcc8da2eb557b61ef05032b (cited), flemish-vlarem-ii-1995/p-4c4111dd0b48a358102b8586 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (context), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context), flemish-vlarem-ii-1995/p-75bcb3b5ae0c1632cc1f487f (context), flemish-vlarem-ii-1995/p-9683c9433e5365c3527ece35 (cited), flemish-vlarem-ii-1995/p-4de1ed23b0f3031e05cee4a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7","kind":"obligation","title":"VLAREM II art. 5.6.1.2.5 §§ 3, 5, 6 and 8 (version from 1 January 2025; section 5.6.1, rubric 6.4 storage of flammable liquids ('brandbare vloeistoffen'), underground tanks placed in a pit): the pit is built according to annex 5.17.6 or an equivalent code of good practice accepted by an expert, its walls do not touch party walls, it serves no other purpose and only the pipes of its tanks pass through it, a free space of at least 50 cm surrounds a tank of more than 2,000 l, and a prefabricated concrete cylinder with a single-walled metal tank is allowed only for flammable liquids for heating buildings up to 5,300 l built to an accepted prototype; the construction and installation rules do not apply to existing tanks (art. 5.6.1.2.11) or to tanks first classified on 1 June 2015 (art. 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b02e6b8ff43423a5e982793","versionStart":"2025-01-01","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4574510b363dd9071d29964f","versionStart":"2025-01-01","quote":"§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dcc8da2eb557b61ef05032b","versionStart":"2025-01-01","quote":"§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9683c9433e5365c3527ece35","versionStart":"2017-02-23","quote":"ART. 5.60.4. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a storage of flammable liquids ('brandbare vloeistoffen') classified under rubric 6.4 in an underground tank placed in a pit (groeve) (section 5.6.1).","evidenceIds":["e6","e2"]},"action":{"text":"Builds the pit according to annex 5.17.6 without its walls touching party walls, uses it only to house the tanks and lets only the pipes needed to operate those tanks pass through it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A tank with a capacity above 2,000 l has a free space of at least 50 cm around it so it can be inspected.","evidenceIds":["e4"]},{"text":"A prefabricated construction of a concrete cylindrical tank containing a single-walled metal tank is allowed only for flammable liquids intended for heating buildings, up to 5,300 l water capacity, if both parts are built to a prototype accepted by an environmental expert for gas or dangerous-substance tanks or a competent expert.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of following annex 5.17.6, the pit may be built according to any other equivalent code of good practice accepted by an environmental expert recognised in the discipline of containers for gases or hazardous substances or by a competent expert (annex 5.17.6, point 7).","evidenceIds":["e16"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2; the second paragraph brings back stores in such places meant for regular short-term storage).","evidenceIds":["e7"]},{"text":"The distance and ban rules and the provisions of the section on the construction and installation of the tanks, their pipes and filling point do not apply to existing tanks: tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993 (art. 5.6.1.2.11 §§ 1-2). A replacement tank meets all rules of the decree except the separation distances (§ 6).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Underground tanks of flammable liquids not classified before 1 June 2015 and classified from that date in rubric 6.4 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.6.1.2.12 § 1); a replacement tank meets all rules of the section except the distance and ban rules and the separation distances (§ 4).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article versions from 1 January 2025 (arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12).","evidenceIds":["e1","e12","e14"]}],"quantities":[{"text":"Free space at least 50 cm for tanks above 2,000 l; prefab heating-fuel construction at most 5,300 l.","evidenceIds":["e4","e5"]}],"limitations":["Split from lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2 (LR5 improvement 2026-12-15), which joined this article with art. 5.17.4.2.5 (rubric 17 dangerous liquids); the regimes have different scope articles, existing-tank definitions and wording, and are now separate records. Sibling successor: lk-0b77502a-857e-4527-bca9-97f3298afdb3.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 are shown in the version 'vanaf 2025-01-01', and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists them from that date; force rests on that consolidation, and the Official Gazette amending decree was not read.","Which regime applies to a depot tank depends on its classification and CLP labelling: section 5.6.1 covers 'brandbare vloeistoffen' of rubric 6.4 (liquids without a CLP hazard pictogram, or liquid fuels without GHS02, each with a flash point above 60 °C up to 250 °C), section 5.17.4 dangerous liquids of rubric 17 (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the environmental permit may set other or additional conditions.","Annex 5.17.6 itself (materials, stability, water- and liquid-tightness, filling) is proposed in lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7; only its point 7 is quoted here. Art. 5.6.1.2.5 §§ 1, 2, 4 and 7 (manufacture and identification plate, permanent leak detection, facilities at the lowest point of the pit, measures against vehicles and loads over the pit) were read and are not claimed here. Art. 5.6.1.2.11 §§ 3-5 (first general inspection and later equipment of existing tanks) and art. 5.6.1.2.12 §§ 2-3 and 5-6 were read and are not claimed. Art. 3.1.1 § 5 (siting rules and the CLP adaptation) was not analysed for these pit rules.","LR5 improvement 2026-12-15: the existing-tank exception (art. 5.6.1.2.11 §§ 1-2 and 6), the exemption for tanks first classified on 1 June 2015 (art. 5.6.1.2.12 §§ 1 and 4), the scope article 5.6.1.1.1 with its transport exclusion and the equivalent-code option of annex 5.17.6, point 7, were added, which the original lacked.","For Flie: a store or asset record could show these pit rules as an office reminder; Flie does not classify a tank or decide that it is existing or compliant.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Successor for art. 5.6.1.2.5 (rubric 6.4) of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e17","e18","e19","e20","e21"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.5, Art. 5.6.1.2.11, Art. 5.6.1.2.12, Art. 5.6.1.1.1, Art. 5.60.4. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92

- inputSha256: `335245a56f507465ba32d474c189a4820193292ffb6aa760b4f2602afef71fd2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6dcc8da2eb557b61ef05032b (context), flemish-vlarem-ii-1995/p-4c4111dd0b48a358102b8586 (cited), flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (context), flemish-vlarem-ii-1995/p-3354a2dfe06f314e9676a50d (cited), flemish-vlarem-ii-1995/p-ab2bf27b160356dc1da3af6d (context), flemish-vlarem-ii-1995/p-b89317f59c41315858f20f74 (context), flemish-vlarem-ii-1995/p-714f2221e0e89fdcf5244271 (cited), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-f809e4d717a0251868026453 (context), flemish-vlarem-ii-1995/p-1a9578bb24cdca5cb7a4eb6e (cited), flemish-vlarem-ii-1995/p-86de77c570fa47688dc2326d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.6, 5.6.1.3.3, 5.17.4.2.6 and 5.17.4.3.3 (fixed tanks for flammable and dangerous liquids, versions from 1 January 2025): construction control of an individually built tank is carried out under annex 5.17.2 and the operator holds its report; for series-built tanks the control may be limited to one prototype inspection per model and the operator holds a declaration of conformity for each tank; above-ground tanks also carry an identification plate under annex 5.17.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4111dd0b48a358102b8586","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.6. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4111dd0b48a358102b8586","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4111dd0b48a358102b8586","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3354a2dfe06f314e9676a50d","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.3. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3354a2dfe06f314e9676a50d","versionStart":"2025-01-01","quote":"Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-714f2221e0e89fdcf5244271","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.6. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-714f2221e0e89fdcf5244271","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-714f2221e0e89fdcf5244271","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a9578bb24cdca5cb7a4eb6e","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.3. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a9578bb24cdca5cb7a4eb6e","versionStart":"2025-01-01","quote":"De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a9578bb24cdca5cb7a4eb6e","versionStart":"2025-01-01","quote":"Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4111dd0b48a358102b8586","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.6. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3354a2dfe06f314e9676a50d","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.3. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-714f2221e0e89fdcf5244271","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.6. (vanaf 2025-01-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a9578bb24cdca5cb7a4eb6e","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.3. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of a classified fixed tank (underground or above-ground) for flammable liquids or dangerous liquids.","evidenceIds":["e2","e7"]},"action":{"text":"Has the construction of the tank checked under annex 5.17.2 and keeps the construction-control report (individually built tank) or a declaration of conformity per tank (series-built tank, prototype inspection per model).","evidenceIds":["e2","e3","e7","e8"]},"conditions":[{"text":"Above-ground tanks for dangerous liquids are made according to a code of good practice of annex 5.17.2.","evidenceIds":["e10"]},{"text":"Each above-ground tank carries an identification plate under annex 5.17.2.","evidenceIds":["e5","e11"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4","e6","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.6, 5.6.1.3.3, 5.17.4.2.6 and 5.17.4.3.3 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Annex 5.17.2 applies to tanks built from 1 January 2025; tanks built earlier follow the annex as it applied before that date (annex 5.17.2 point 6, see the separate proposition). The detailed annex requirements on construction files and prototype inspections address tank builders and experts and were not turned into propositions.","For Flie: a depot asset record could store these documents as the company's own attachments; it cannot judge their validity.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e13","e14","e15"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.6, Art. 5.6.1.3.3, Art. 5.17.4.2.6, Art. 5.17.4.3.3. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c638511-1611-4d17-a2c1-48f80eabeaa7

- inputSha256: `391d2bb61a5cf6b1d742e150a3e4b5e5c04202f9062a8ec82e703e53870245e6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4c4111dd0b48a358102b8586 (context), flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (cited), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (context), flemish-vlarem-ii-1995/p-714f2221e0e89fdcf5244271 (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (cited), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c638511-1611-4d17-a2c1-48f80eabeaa7","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.7 and 5.17.4.2.7 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): before a tank is placed in the ground or in a pit, tank and pit are checked against the decree; after installation and before use the tank, pipes and fittings, overfill system, leak-detection system and, where present, cathodic protection, liquid-tight track, hydrocarbon separator or collection system and vapour recovery are checked under the supervision of an environmental expert for gas or dangerous-substance tanks or a competent expert, or for heating storage a recognised fuel-oil technician; the pipework undergoes a tightness test and the operator shows the permit or notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:\n1° de houder;\n2° de leidingen en het toebehoren;\n3° het overvulwaarschuwings- of overvulbeveiligingssysteem;\n4° het lekdetectiesysteem;\n5° in voorkomend geval, de kathodische bescherming;\n6° in voorkomend geval, de vloeistofdichte piste;\n7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;\n8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a13f0d5d316d3e7889767ba3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.7. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a13f0d5d316d3e7889767ba3","versionStart":"2025-01-01","quote":"Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:\n1° de houder;\n2° de leidingen en het toebehoren;\n3° het overvulwaarschuwings- of overvulbeveiligingssysteem;\n4° het lekdetectiesysteem;\n5° in voorkomend geval, de kathodische bescherming;\n6° in voorkomend geval, de vloeistofdichte piste;\n7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;\n8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a13f0d5d316d3e7889767ba3","versionStart":"2025-01-01","quote":"Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a13f0d5d316d3e7889767ba3","versionStart":"2025-01-01","quote":"Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5de6622e78f87d177e2373dd","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.7. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a13f0d5d316d3e7889767ba3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.7. (vanaf 2025-01-01)"}],"actor":{"text":"Operator installing a classified underground tank for flammable or dangerous liquids; the checks are supervised by an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for heating storage, a recognised fuel-oil technician (stookolietechnicus).","evidenceIds":["e6","e9"]},"action":{"text":"Has the tank (and pit) checked before placement and, after installation but before first use, has the installation checked against the decree; the installed pipework is tightness-tested.","evidenceIds":["e2","e3","e4","e8","e10"]},"conditions":[{"text":"Items checked after installation: the tank; pipes and fittings; overfill warning or protection system; leak-detection system; where present, cathodic protection, liquid-tight track, hydrocarbon (KWS) separator or collection system, and vapour-recovery facilities.","evidenceIds":["e3","e8"]},{"text":"Cathodic protection is checked together with an environmental expert in soil corrosion.","evidenceIds":["e6","e9"]},{"text":"The operator gives access to the environmental permit or acknowledgement, or to the permit application or notification.","evidenceIds":["e5"]}],"timing":[{"text":"Before placement and after installation but before the tank is used; article versions from 1 January 2025.","evidenceIds":["e1","e7","e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.7 and 5.17.4.2.7 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The resulting certificate and green, orange or red label are regulated in arts. 5.6.1.2.9-5.6.1.2.10 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126) and 5.17.4.2.9-5.17.4.2.10 (separate proposition).","For an installer or groundworks contractor these are dated milestones the office could track; Flie must not record a check as passed unless the expert's certificate is held.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e12"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.7, Art. 5.17.4.2.7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1644167d-c14d-4d52-9ea0-b28ba0344edd

- inputSha256: `c28c8ca5872497e8589ce61102473e96b50d21cc9fa02f355efb43c102dd7ef5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1644167d-c14d-4d52-9ea0-b28ba0344edd","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.8 § 3, second and third subparagraphs, and 5.17.4.2.8 § 3, second and third subparagraphs (underground tanks, versions from 1 January 2025): tanks are definitively taken out of service under arts. 5.6.1.2.13 or 5.17.4.2.13 on the first of the date on which the calculated or expected service life under annex 5.17.2 expires and the date on which the remaining minimum service life, determined with the control method of § 2, third subparagraph, 6°, expires; by derogation the service life may be extended after it is reached if a control method accepted by the Environment department is used, the expert draws up a certificate of the extension, and the tank is taken out of service when the extended life expires","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:\n1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;\n2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the expert who draws up the certificate of a service-life extension.","evidenceIds":["e2","e3","e5","e6"]},"action":{"text":"Takes the tank definitively out of service on the first of the dates on which its calculated or expected service life or its remaining minimum service life expires.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The remaining minimum service life is determined with the control method of § 2, third subparagraph, 6°.","evidenceIds":["e2","e5"]}],"exceptions":[{"text":"By derogation from the second subparagraph, the service life may be extended after the calculated or expected service life or the remaining minimum service life has been reached, provided a control method is used that allows the quality state and remaining minimum service life to be estimated and that is accepted by the Environment department competent for the environmental permit; the expert draws up a certificate of the extension, and the tank is definitively taken out of service when the extended life expires.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.8 and 5.17.4.2.8 in the version from 1 January 2025 with an open end date and no later or future version (table of contents, p-6cf065d4707699eace3f6f04 and p-39b4abca03006c1a136b1289), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The service life comes from the annex 5.17.2 construction documents, which apply to tanks built from 1 January 2025; how this paragraph applies to older tanks without a stated service life was not established.","Decommissioning itself (emptying, cleaning and removal within 36 months) is covered by the proposition on arts. 5.6.1.2.13 and 5.17.4.2.13.","The separate deviation from the inspection periods for tanks outside water-catchment areas and protection zones (§ 3, first subparagraph) is stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e.","LR5 improvement 2026-12-23: split from the compound record lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found listed the deviation from the inspection periods as an exception to decommissioning, which it does not qualify; this record states the decommissioning date and its extension only. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","evidenceIds":["e2","e3","e5","e6"],"note":"Atomic successor: § 3, second and third subparagraphs (date of definitive decommissioning and its extension)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.8, Art. 5.17.4.2.8. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09ecf265-ff63-4319-a40d-d952b59e93e8

- inputSha256: `bbac4ffb08d4dd571256d18556ffe48ea4566bfbb88ebb9c9aa2a9d81941074b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (context), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (cited), flemish-vlarem-ii-1995/p-3354a2dfe06f314e9676a50d (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (cited), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-1995/p-00f16439f7fb449d4b3385dc (context), flemish-vlarem-ii-1995/p-1e168ef950382a312c910573 (cited), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (context), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (cited), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09ecf265-ff63-4319-a40d-d952b59e93e8","kind":"obligation","title":"VLAREM II art. 5.6.1.3.1 (above-ground storage of flammable liquids, rubric 6.4, version from 1 January 2025): tanks are placed in or above a bund to prevent the spread of fire and soil or groundwater pollution; the environmental permit may allow equivalent collection systems, and double-walled tanks with a permanent leak-detection system meeting annex 5.17.3 are exempt; transitional rules of arts. 5.6.1.3.17 and 5.6.1.3.18 limit the duty for tanks newly classified in rubric 6.4 from 1 June 2015 that are part of a tank park (those outside a tank park had to comply by 1 June 2020 unless the permit says otherwise) and, for existing tanks, exclude the construction and liquid-tightness of tank-park bunds","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e7231f6be7d459387cb735e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e7231f6be7d459387cb735e","versionStart":"2025-01-01","quote":"De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e7231f6be7d459387cb735e","versionStart":"2025-01-01","quote":"Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f953bc9c6a25f629f47bff2","versionStart":"2017-02-23","quote":"De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ccc2a32aaa60b4b0a82f8207","versionStart":"2019-10-01","quote":"2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e7231f6be7d459387cb735e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.1. (vanaf 2025-01-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of a classified above-ground store of flammable liquids (rubric 6.4, art. 5.6.1.1.1 § 1).","evidenceIds":["e2","e4"]},"action":{"text":"Places the tanks in or above a bund (inkuiping) to prevent fire spreading and soil or groundwater pollution.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4; short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, quays or rail yards, is not subject to the decree (stores there intended for regular short-term storage are).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The environmental permit may allow equivalent collection systems.","evidenceIds":["e2"]},{"text":"Not required for double-walled tanks with a permanent leak-detection system that meets annex 5.17.3.","evidenceIds":["e3"]},{"text":"Above-ground tanks that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date: the provisions of the section on the bund (inkuiping), like those on distances and on construction and installation, do not apply (art. 5.6.1.3.18 § 1).","evidenceIds":["e6"]},{"text":"By derogation, such tanks that are not part of a tank park had to meet art. 5.6.1.3.1 (and 5.6.1.3.6 to 5.6.1.3.8) by 1 June 2020, unless the environmental permit states otherwise; the bund exemption therefore remains only for such tanks in a tank park, or where the permit provides otherwise (art. 5.6.1.3.18 § 4).","evidenceIds":["e7"]},{"text":"When such tanks are replaced, the new tanks meet all provisions of the section except the distance and prohibition rules and separation distances, so the bund rule applies to them (art. 5.6.1.3.18 § 2).","evidenceIds":["e8"]},{"text":"Tanks whose storage was permitted on 1 June 2015 (or applied or notified before then) under former rubric 17.2 or 17.3 and is classified in rubric 6.4 from that date: the same transitional provisions apply to the stricter conditions, without prejudice to the permit's special conditions; those not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as applicable before 1 June 2015 (art. 5.6.1.3.18 § 7).","evidenceIds":["e10","e11"]},{"text":"Existing tanks (for example those whose operation was permitted on 1 January 1993; art. 5.6.1.3.17 § 1): the rules on the construction and liquid-tightness of the bund of tank parks are excluded from the duty to comply with the chapter (art. 5.6.1.3.17 § 4, 2°).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]},{"text":"Tanks newly classified in rubric 6.4 from 1 June 2015 and not part of a tank park: compliance with art. 5.6.1.3.1 by 1 June 2020, unless the permit states otherwise.","evidenceIds":["e7"]},{"text":"At the renewal of the environmental permit, tanks newly classified from 1 June 2015 are deemed existing tanks within art. 5.6.1.3.17 § 1, second subparagraph.","evidenceIds":["e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.1 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 applies to classified storage of flammable liquids (rubric 6.4 of the VLAREM I classification list, not part of this source); subsection 5.6.1.2 covers underground tanks and 5.6.1.3 above-ground tanks. Whether a company's depot tank falls under rubric 6.4 or, as a dangerous liquid, under rubric 17 and section 5.17.4 (depending on its CLP/GHS02 labelling, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4), and in which class, was not verified; the environmental permit may set other or additional conditions.","The bund capacity is set in art. 5.6.1.3.7 (lk-318f3654-b53f-4e72-a4b7-08db1be633d3); the same rule for dangerous liquids is art. 5.17.4.3.1 § 1 (p-99410550b1163d0829f676d5, outside this batch, read as context). For private heating-oil tanks see art. 6.5.2.2 (separate proposition).","LR5 improvement 2026-12-15: two blind Opus initial reviews (run-lr5-opus-w5-7e13-a and -b) found the transitional regimes of the same subsection missing. Added from the archived text: the scope of art. 5.6.1.1.1 §§ 1-2 (rubric 6.4; short-term transport storage excluded), art. 5.6.1.3.18 §§ 1-4 and 7 (tanks newly classified from 1 June 2015; 1 June 2020 for tanks outside a tank park; replacement tanks; deemed existing at permit renewal; tanks formerly under rubric 17.2/17.3) and art. 5.6.1.3.17 § 4, 2° (existing tanks: construction and liquid-tightness of tank-park bunds excluded). Art. 5.6.1.3.17 § 2 (existing tanks) disapplies the rules on construction and installation of tanks, pipes and filling point but does not name the bund, so it is not read as an exemption from art. 5.6.1.3.1; § 4 required existing tanks to meet the chapter by 1 August 1999 or 2001 and § 6 set 1 January 2003 for arts. 5.6.1.3.6 to 5.6.1.3.8 for tanks outside a tank park. How § 3 (deemed existing at renewal) combines with § 4 of art. 5.6.1.3.18 is not stated and was not decided. The same regimes are summarised in lk-c298397c-af4b-403b-893c-45e3b019ec27. Which date a given depot tank was first permitted or classified is company data that was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.3.1, Art. 5.6.1.1.1, Art. 5.6.1.3.18, Art. 5.6.1.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93589747-222b-4e1c-96c3-a6e0718c930f

- inputSha256: `727801db44ae7699e5ac83758f1dd26a2df4b48d641e8f4cd111ce00b0dba1ef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-38712ff1d1888cf6e9c0c7f4 (context), flemish-vlarem-ii-1995/p-5727c4816cc103089e9f2a2c (cited), flemish-vlarem-ii-1995/p-c1820457c7641312c85cab86 (cited), flemish-vlarem-ii-1995/p-085f82ec373050ef6fec98f5 (cited), flemish-vlarem-ii-1995/p-06ff185623b00c193c398d18 (context), flemish-vlarem-ii-1995/p-f8087dcd65b95b70472648a5 (cited), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93589747-222b-4e1c-96c3-a6e0718c930f","kind":"deadline","title":"VLAREM II art. 5.6.1.3.14 §§ 1, 2 and 4 (above-ground storage of flammable liquids, version from 1 January 2025): installations undergo a limited inspection at least every three years and never more than 40 months apart, and a general inspection with internal cleaning at least every twenty years (for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life, whichever is shorter); tanks up to 20,000 l with flash point up to 100 °C, up to 50,000 l above 100 °C and class 2 stores of liquids solid at ambient temperature need only the limited inspection; equivalent inspections without cleaning need a shorter, risk-based interval; outside water-catchment areas and protection zones a recognised control method may justify other intervals","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5727c4816cc103089e9f2a2c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.14. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8087dcd65b95b70472648a5","versionStart":"2025-01-01","quote":"§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5727c4816cc103089e9f2a2c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.14. (vanaf 2025-01-01)"}],"actor":{"text":"Operator of a classified above-ground store of flammable liquids.","evidenceIds":["e2"]},"action":{"text":"Has the installations undergo a limited inspection and, where required, a general inspection preceded by internal cleaning of the tank.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The limited inspection covers among other things the overfill and leak-detection systems and the bund (content, tightness, contamination, observation wells).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Only the limited inspection is needed for tanks with flash point up to 100 °C and individual capacity up to 20,000 l, tanks with flash point above 100 °C up to 50,000 l, and class 2 stores of flammable liquids that are solid at ambient temperature.","evidenceIds":["e7"]},{"text":"Equivalent inspections without internal cleaning are allowed at a shorter interval than 20 years fixed by a risk analysis of an environmental expert for gas or dangerous-substance tanks.","evidenceIds":["e8"]},{"text":"Outside water-catchment areas and protection zones the periods may be deviated from with a control method recognised by the environmental-permit division that estimates the tank's quality and service life.","evidenceIds":["e9"]}],"timing":[{"text":"Limited inspection at least every three years, never more than 40 months between two inspections.","evidenceIds":["e2"]},{"text":"General inspection at least every twenty years; for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life under annex 5.17.2, whichever is shorter.","evidenceIds":["e5","e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"20,000 l (flash point up to 100 °C) and 50,000 l (flash point above 100 °C) thresholds for the limited-inspection-only regime.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.14 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with an open end; force on 23 December 2026 and later amendments were not verified.","Chapter 5.6 applies to classified storage of flammable liquids (rubric 6.4 of the classification list, which is annex 1 to VLAREM II and is in this source in the version from 3 November 2026, and in flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03; its thresholds are not restated here); subsection 5.6.1.2 covers underground tanks and 5.6.1.3 above-ground tanks. Whether a company's depot tank falls under rubric 6.4 or, as a dangerous liquid, under rubric 17 and section 5.17.4 (depending on its CLP/GHS02 labelling, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4), and in which class, was not verified; the environmental permit may set other or additional conditions.","Art. 5.6.1.3.14 § 3 (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; p-06ff185623b00c193c398d18) was read as context. The certificate and green/orange/red label follow arts. 5.6.1.3.15-5.6.1.3.16 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126); the parallel rule for dangerous liquids is lk-9ade937a-2bd6-4335-a24d-b09763fd62d7.","Typical depot diesel tanks of a few thousand litres fall in the limited-inspection-only regime if they are classified under rubric 6.4; that classification was not verified.","Related timing rules, not claimed: after an orange label the tank may still be filled for at most six months and a new inspection is carried out before that period ends (art. 5.6.1.3.16, second subparagraph, version from 1 January 2025); for existing tanks (art. 5.6.1.3.17, § 3) and tanks first classified on 1 June 2015 (art. 5.6.1.3.18, § 1) the first general inspection had transitional dates, all past, after which the periodic inspections follow arts. 5.6.1.3.14 and 5.6.1.3.15. They do not change the intervals of art. 5.6.1.3.14.","LR5 improvement 2026-12-23: following a blind Opus initial review (claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), the force check cites the Codex copy of 13 December 2026 and a limitation points to arts. 5.6.1.3.16 to 5.6.1.3.18; the claims are unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.3.14. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a

- inputSha256: `13d9e80db87293037219cc55011760b2584d84a09240bcc8c83b19a1deb20be1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (context), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (cited), flemish-vlarem-ii-1995/p-968c4f301acbc7ed3dced8ac (context), flemish-vlarem-ii-1995/p-7effc43565faaf2df9cda26a (cited), flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a","kind":"prohibition","title":"VLAREM II art. 5.6.1.3.19 § 2 (above-ground tanks for flammable liquids, rubric 6.4, version from 1 January 2025): after a professional repair the tank may be used again only after a certificate from an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of flammable liquids for heating buildings, a recognised fuel-oil technician, from which it must clearly appear that the tank and the installation meet the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7effc43565faaf2df9cda26a","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"}],"actor":{"text":"Operator of a classified above-ground tank for flammable liquids (section 5.6.1); the certificate is issued by an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of flammable liquids for heating buildings, a recognised fuel-oil technician.","evidenceIds":["e2","e3"]},"action":{"text":"Does not use a professionally repaired tank again until such a certificate has been issued.","evidenceIds":["e2"]},"conditions":[{"text":"The certificate must show unambiguously that the tank and the installation meet the requirements of the decree.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.19 in its version from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The dangerous-liquid counterpart (art. 5.17.4.3.21 § 2), which limits the fuel-oil technician to storage of group 2 dangerous liquids for heating buildings, is stated in lk-3c767358-1a79-458a-9888-d8c49faa0269; decommissioning (§ 3) is stated in lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96. § 1 (measures when leaks are found) was read as context only.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-22f89633-660f-4684-ac77-139c33896d7d, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states art. 5.6.1.3.19 § 2 only. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-22f89633-660f-4684-ac77-139c33896d7d","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.3.19, Art. 5.6.1.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96

- inputSha256: `724fae2ef1bd4b72a225ddd386c3054293201b18e41462b1aca13bda52d56474`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (context), flemish-vlarem-ii-1995/p-79d652f0e63ca83410c6a23e (cited), flemish-vlarem-ii-1995/p-968c4f301acbc7ed3dced8ac (context), flemish-vlarem-ii-1995/p-7effc43565faaf2df9cda26a (context), flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (cited), flemish-vlarem-ii-1995/p-12b3b020f55841c39f8fa13a (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96","kind":"deadline","title":"VLAREM II art. 5.6.1.3.19 § 3 (above-ground tanks for flammable liquids, rubric 6.4, version from 1 January 2025): on permanent decommissioning, whether or not because of leaks, the tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA, or, if removal is materially impossible, emptied and cleaned within the same period with explosion-protection and soil and groundwater measures in consultation with an environmental expert, a competent expert or, for heating storage of flammable liquids, a recognised fuel-oil technician; since 1 June 2015 the expert or technician issues a certificate, stating their name and recognition number, that the decommissioning followed the rules of the trade","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c277a5d3b6437fbc31e032ca","versionStart":"2025-01-01","quote":"De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79d652f0e63ca83410c6a23e","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.19. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"}],"actor":{"text":"Operator of a classified above-ground tank for flammable liquids (section 5.6.1); the environmental expert in the discipline of tanks for gases or dangerous substances, the competent expert or, for storage of flammable liquids for heating buildings, the recognised fuel-oil technician.","evidenceIds":["e2","e3","e4","e6"]},"action":{"text":"Empties, cleans and removes a permanently decommissioned tank within 36 months, or, where removal is materially impossible, empties and cleans it in place with the necessary safety measures; the expert or technician certifies the decommissioning.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies on permanent decommissioning of a tank, whether or not because of leaks, and without prejudice to the VLAREMA (Flemish government decision of 17 February 2012 on materials and waste).","evidenceIds":["e2"]},{"text":"Where removal is materially impossible, within the same period and in consultation with the expert or technician, the tank is emptied and cleaned and the necessary measures are taken for explosion protection and to prevent soil and groundwater pollution.","evidenceIds":["e3"]},{"text":"From 1 June 2015 the expert or recognised fuel-oil technician draws up a certificate on the decommissioning from which it clearly appears that it was carried out according to the rules of the trade; the certificate states the name and recognition number of the expert or technician.","evidenceIds":["e4"]},{"text":"The Flemish minister may further set the minimum content and the form of the certificate.","evidenceIds":["e5"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e6"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; certificates from 1 June 2015.","evidenceIds":["e2","e4"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"36 months.","evidenceIds":["e2"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.19 in its version from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Unlike underground tanks, the above-ground text does not require filling with inert material when removal is impossible. Whether the minister has set the content or form of the certificate was not researched. Relevant to demolition and renovation work that removes tanks; waste and soil rules apply separately and were not checked.","Re-use after repair (§ 2) is stated in lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a; the dangerous-liquid counterpart is lk-7497da47-b87d-4150-995d-8a3154d90e76.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-22f89633-660f-4684-ac77-139c33896d7d, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states art. 5.6.1.3.19 § 3 only. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-22f89633-660f-4684-ac77-139c33896d7d","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.3.19, Art. 5.6.1.1.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7

- inputSha256: `0ea0a11b4833a5e0853b9e419a72d76df5075c781a335ba237a47271419ced49`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (cited), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (context), flemish-vlarem-ii-1995/p-75bcb3b5ae0c1632cc1f487f (context), flemish-vlarem-ii-1995/p-9683c9433e5365c3527ece35 (cited), flemish-vlarem-ii-1995/p-4de1ed23b0f3031e05cee4a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7","kind":"obligation","title":"VLAREM II annex 5.17.6 (pits for underground tanks): a pit (groeve) may be built of reinforced concrete, fibre concrete, sprayed concrete, brick masonry or concrete-block masonry, designed for earth and groundwater pressure, the tank load and roof loads under the applicable standards, made watertight and liquid-tight, and built according to the annex or an equivalent code of good practice accepted by an environmental expert in the discipline of containers for gases or hazardous substances or a competent expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)\n1. MATERIALEN\nDe volgende materialen mogen voor de bouw van een groeve worden aangewend:\n- gewapend beton;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"- vezelbeton;\n- spuitbeton;\n- metselwerk in baksteen;\n- metselwerk in betonblokken.\n2. STABILITEIT\nBij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:\n- de optredende gronddrukken en grondwaterdrukken;\n- de lastverdeling van de tank op de groeve;\n- de daklasten"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"3. WATERDICHTHEID VAN DE GROEVE"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9683c9433e5365c3527ece35","versionStart":"2017-02-23","quote":"ART. 5.60.4. (vanaf 2017-02-23)"}],"actor":{"text":"Whoever builds a pit for an underground tank under art. 5.6.1.2.5, § 3 (flammable liquids) or art. 5.17.4.2.5, § 3 (hazardous products); the annex itself names no actor.","evidenceIds":["e1","e4","e9","e10"]},"action":{"text":"Build the pit according to annex 5.17.6 or an equivalent accepted code of good practice.","evidenceIds":["e4"]},"conditions":[{"text":"Permitted materials: reinforced concrete, fibre concrete, sprayed concrete, brick masonry, concrete-block masonry.","evidenceIds":["e1","e2"]},{"text":"The design accounts for earth and groundwater pressures, the tank load on the pit and roof loads; calculation and sizing follow the applicable standards.","evidenceIds":["e2","e8"]},{"text":"Watertightness can be ensured under the rules of the named technical specifications for private building works (section 3); for liquid-tightness the sealing system chosen must resist the products stored in the tank (section 4).","evidenceIds":["e3","e5","e6"]},{"text":"If the pit of a metal tank is filled with sand, earth or another material, a competent corrosion bureau must confirm that the fill is 'little corrosive', holds nothing that can damage the wall or its coating, or is inert (section 6).","evidenceIds":["e7"]}],"exceptions":[{"text":"An equivalent code of good practice accepted by a recognised environmental expert or a competent expert.","evidenceIds":["e4"]}],"limitations":["Arts. 5.6.1.2.5, § 3 and 5.17.4.2.5, § 3 (versions from 1 January 2025) make the annex binding; their other paragraphs on pits are in lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7 (art. 5.6.1.2.5) and lk-0b77502a-857e-4527-bca9-97f3298afdb3 (art. 5.17.4.2.5), successors of the split record lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2. Section 5 of the annex (a recommendation) and the rest of section 6 (fill for thermosetting-plastic tanks; filling is mandatory for group 1 hazardous liquids unless the permit says otherwise) are not claimed here. The mechanical article label of these passages ('Art. 5.60.4') is wrong: the text is annex 5.17.6.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: cross-reference to the split record lk-e18bbe8f replaced by its successors, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e12","e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.6.1.2.5, Art. 5.17.4.2.5, Art. 5.60.4. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3

- inputSha256: `8be6f46124f9b68f8c893d6f884b6eb795b91e9f1938f6f8c9b1a9b50a963492`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (cited), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (context), flemish-vlarem-ii-1995/p-5e75c9b3a7d2fea8074c69f0 (context), flemish-vlarem-ii-1995/p-f01e6967e8f867c828a14ee3 (cited), flemish-vlarem-ii-1995/p-9dbc311dc4377347ab0ec79d (context), flemish-vlarem-ii-1995/p-6315285850799b5a0a4d0dbc (context), flemish-vlarem-ii-1995/p-634158af578cbcebdf4d139b (cited), flemish-vlarem-ii-1995/p-e34e35e36fab786bdbe3d08f (context), flemish-vlarem-ii-1995/p-3c3aced08615a1cc32c86673 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3","kind":"prohibition","title":"VLAREM II art. 5.61.2 § 3 (rubric 61 installations for excavated soil): unless the environmental permit provides otherwise, the normal supply and removal of excavated soil may not take place before 7:00 or after 19:00","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f01e6967e8f867c828a14ee3","versionStart":"2019-10-01","quote":"§ 3. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag de normale aan- en afvoer van uitgegraven bodem niet vóór 7 uur en na 19 uur plaatsvinden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-634158af578cbcebdf4d139b","versionStart":"2019-10-01","quote":"ART. 5.61.2. (vanaf 2019-10-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4c3a4e6ec867ac8165b6d9a","versionStart":"2019-04-01","quote":"ART. 5.61.1. (vanaf 2019-04-01)"}],"actor":{"text":"Operator of an installation classified under rubric 61 of the classification list (chapter 5.61 of VLAREM II).","evidenceIds":["e1"]},"action":{"text":"Do not let the normal supply (aanvoer) and removal (afvoer) of excavated soil at the installation take place before 7 o'clock or after 19 o'clock.","evidenceIds":["e2"]},"exceptions":[{"text":"The environmental permit for the classified installation or activity may set other hours.","evidenceIds":["e2"]}],"timing":[{"text":"Normal supply and removal only between 7:00 and 19:00.","evidenceIds":["e2"]}],"limitations":["Archived VLAREM II plain-text consolidation only (archived SHA-256 1acee144…); the article carries the version marker '(vanaf 2019-10-01)' and the archive mixes historical versions. Whether this wording is still in force on 9 December 2026, and any later amendment, was not verified against the authentic Belgian Official Gazette publication or the current Navigator consolidation.","Applies only to installations classified under rubric 61 of the classification list (art. 5.61.1 § 1); which rubric 61 sub-rubric and capacity a given company's site or yard falls under, and the conditions of its own environmental permit, were not determined. Each provision yields to a different rule in the environmental permit.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions. Flie must not claim compliance from it.","The text speaks of 'normal' supply and removal and does not define exceptional transport; whether it covers days of the week or public holidays is not stated in the passage. The obligation rests on the installation's operator, not on the haulier or the construction site that sends the soil; a construction company planning soil transport to such an installation could only show the window as a planning hint, never as a block, and must use the hours in the installation's own permit where they differ."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e3","e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.61.2, Art. 5.61.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8

- inputSha256: `4603b51e84291c975c7e4053c7131d53a023b01c1572aae572efd6ba457a7589`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (cited), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (context), flemish-vlarem-ii-1995/p-f01e6967e8f867c828a14ee3 (context), flemish-vlarem-ii-1995/p-9dbc311dc4377347ab0ec79d (cited), flemish-vlarem-ii-1995/p-c368ad7a33ca8426fd167809 (context), flemish-vlarem-ii-1995/p-6315285850799b5a0a4d0dbc (context), flemish-vlarem-ii-1995/p-634158af578cbcebdf4d139b (cited), flemish-vlarem-ii-1995/p-e34e35e36fab786bdbe3d08f (context), flemish-vlarem-ii-1995/p-3c3aced08615a1cc32c86673 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8","kind":"obligation","title":"VLAREM II art. 5.61.2 § 4 (rubric 61 installations for excavated soil): unless the environmental permit provides otherwise, the operator keeps a register recording at least, for each supply, a sequence number, date and hour, provenance and origin, carrier, quantity and remarks including refused loads; for storage, where the batch lies; and for each removal, destination, carrier and quantity","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9dbc311dc4377347ab0ec79d","versionStart":"2019-10-01","quote":"§ 4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9dbc311dc4377347ab0ec79d","versionStart":"2019-10-01","quote":"1° voor wat betreft de aanvoer:\na) het volgnummer, de datum en het uur van de aan­voer van de uitgegraven bodem;\nb) de herkomst en oorsprong van de uitgegraven bo­dem;\nc) de vervoerder van de uitgegraven bodem;\nd) de hoeveelheid aangevoerde uitgegraven bodem;\ne) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aange­voer­de uitge­graven bodem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9dbc311dc4377347ab0ec79d","versionStart":"2019-10-01","quote":"2° voor wat betreft de opslag: de plaats waar de gele­verde partij opgeslagen ligt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9dbc311dc4377347ab0ec79d","versionStart":"2019-10-01","quote":"3° voor wat betreft de afvoer:\na) de bestemming van de uitgegraven bodem;\nb) de vervoerder van de uitgegraven bodem;\nc) de hoeveelheid aangevoerde uitgegraven bodem;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-634158af578cbcebdf4d139b","versionStart":"2019-10-01","quote":"ART. 5.61.2. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4c3a4e6ec867ac8165b6d9a","versionStart":"2019-04-01","quote":"ART. 5.61.1. (vanaf 2019-04-01)"}],"actor":{"text":"Operator (exploitant) of an installation classified under rubric 61 of the classification list (chapter 5.61 of VLAREM II).","evidenceIds":["e1","e2"]},"action":{"text":"Keep a register that records at least the listed data on supply, storage and removal of excavated soil.","evidenceIds":["e2"]},"conditions":[{"text":"Supply: sequence number, date and hour of the supply; provenance and origin; carrier; quantity supplied; remarks on the soil and the supply, including refused loads.","evidenceIds":["e3"]},{"text":"Storage: the place where the delivered batch is stored.","evidenceIds":["e4"]},{"text":"Removal: destination; carrier; quantity.","evidenceIds":["e5"]}],"exceptions":[{"text":"The environmental permit for the classified installation or activity may provide otherwise.","evidenceIds":["e2"]}],"quantities":[{"text":"The listed data are a minimum ('ten minste').","evidenceIds":["e2"]}],"limitations":["Archived VLAREM II plain-text consolidation only (archived SHA-256 1acee144…); the article carries the version marker '(vanaf 2019-10-01)' and the archive mixes historical versions. Whether this wording is still in force on 9 December 2026, and any later amendment, was not verified against the authentic Belgian Official Gazette publication or the current Navigator consolidation.","Applies only to installations classified under rubric 61 of the classification list (art. 5.61.1 § 1); which rubric 61 sub-rubric and capacity a given company's site or yard falls under, and the conditions of its own environmental permit, were not determined. Each provision yields to a different rule in the environmental permit.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions. Flie must not claim compliance from it.","The archived text of the removal item c) reads 'de hoeveelheid aangevoerde uitgegraven bodem' (quantity supplied) under 'afvoer', which looks like an error for the quantity removed; read the authentic text. The passage does not state a retention period, a format or who may consult the register. A construction company that only sends soil to such an installation is not the register keeper; Flie could at most help an operator export per-load data (date, time, site of origin, carrier, quantity), never assert that a register meets this article."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.61.2, Art. 5.61.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad

- inputSha256: `7b98e90f1c869499d9869235c45d8284dfe305da074bf703da8fa73517628804`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad","kind":"prohibition","title":"VLAREM II art. 6.11.1 (version from 5 September 2016): without prejudice to the Rural Code, the Forest Decree and the Nature Conservation Decree, burning any substance in the open air is prohibited, except in nine listed cases (management fires in forest and nature areas with written consent, an approved plan or a permit; plant waste from own farming, landscape maintenance or phytosanitary need when removal is impossible; dry untreated wood for a campfire or in a patio heater; animal waste with the inspector's written consent; folklore events with municipal consent more than 100 m from dwellings; fire-fighting drills)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"ART. 6.11.1. (vanaf 2016-09-05)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"ART. 6.11.1. (vanaf 2016-09-05)"}],"actor":{"text":"Anyone, including a contractor and its workers on a construction site or at the company's yard: the Title VI conditions, chapter 6.11 included, apply generally unless otherwise provided (art. 6.1.0.1) and are not limited to classified installations.","evidenceIds":["e2","e14"]},"action":{"text":"Does not burn any substance in the open air, outside the listed exceptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Rural Code, the Forest Decree of 13 June 1990 and the Nature Conservation Decree of 21 October 1997 continue to apply.","evidenceIds":["e2"]}],"exceptions":[{"text":"Management fires in forest and nature areas when removal or on-site processing of the biomass is impossible, with written municipal consent, an approved management plan or a permit of the Agency for Nature and Forests.","evidenceIds":["e3"]},{"text":"Open-air burning of plant waste from one's own farming activities or from landscape maintenance when removal or on-site processing is impossible, or when phytosanitary reasons require it.","evidenceIds":["e8","e4","e9"]},{"text":"Dry untreated wood for a campfire, or dry untreated wood or solid fossil fuel in a patio heater.","evidenceIds":["e5","e10"]},{"text":"Animal waste under the animal by-products decree, with the inspector's written consent.","evidenceIds":["e11"]},{"text":"Dry combustible material other than waste, dry untreated wood and undecorated Christmas trees at folklore events, with written municipal consent and more than 100 m from dwellings; open-air burning other than of waste in fire-fighting drills.","evidenceIds":["e6","e7"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point on the general ban on burning waste referred to by lk-804f0903-4b0e-42ef-95a6-c45529efe058; no research package assigned these passages. Sources: flemish-vlarem-ii-1995 (art. 6.11.1, p-5c55f993247e4c3872de6dee, no version ID) and flemish-materials-decree-2011 (art. 12 § 1, p-3302813bbd68667fa051c72e, version ID 1451116 from 18 July 2022; art. 46 § 1, p-2871af2cc932cda388f86c84, version ID 1536886 from 1 January 2026).","Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of VLAREM II art. 6.11.1 quoted here (from 5 September 2016) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends VLAREM II art. 6.11.1 or the Materials Decree. The decree that produced the quoted version of art. 6.11.1 (from 5 September 2016) is not archived, so that wording still rests on Codex. The decree behind the Materials Decree version of art. 46 from 1 January 2026 is not one of these three and was not identified. The Materials Decree versions are listed in the archived Codex document with no end date and no future version for these articles; they were not compared with live Codex on 9 December 2026.","Reading: none of the exceptions covers waste from construction, demolition or renovation work, packaging or offcuts, so burning them on a site or at a yard falls under the ban; the exceptions are summarised, not quoted in full (point 7° refers to art. 6 of the Flemish decree of 21 June 2013 on animal by-products). The Materials Decree art. 12 § 1 bans abandoning or managing waste contrary to the decree and its implementing decrees; its link with burning is a reading, not stated in the text. Sanctions under the environmental enforcement rules were not read.","For Flie: a short site rule in a worker briefing or toolbox document ('no burning of waste on site') fits the existing document features; Flie must not record or report a suspected violation by a named worker.","LR5 improvement 2026-12-15: two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found that this record joined three separately amendable rules. It now states only the VLAREM II art. 6.11.1 ban and its nine exceptions. The Materials Decree art. 46 § 1, 1° environmental levy (150 euro per tonne x K, at least 250 euro, owed by the person who burns the waste, multiplied by 1.5 from 1 July 2015 and indexed) moved to lk-c8a4f1fe-98f0-42d2-b351-6f611eae8f1b; the Materials Decree art. 12 § 1 ban on abandoning or managing waste contrary to the decree is a separate prohibition stated in lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a and is no longer a condition here. Earlier limitations that mention these Materials Decree articles are kept as history. The actor now rests on art. 6.1.0.1 (version from 23 February 2017). The statement that none of the exceptions covers construction or demolition waste was moved out of the title; it remains a reading (see above). The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 6.11.1 in the same version from 5 September 2016 and no later one.","Overlap: lk-caf31c2d-6a7b-4016-8ec8-32297bebc4b7 states the same art. 6.11.1 ban with its nine exceptions; a merge of the two records is recommended in a later review and was not done here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 6.1.0.1, Art. 6.11.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c

- inputSha256: `2d0367a3b438bf6428af4a35f079295736bd94a172dd7b150d20fd709e3ccef6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e97fbcab68be4500a9040df6 (context), flemish-vlarem-ii-1995/p-27ddae99831f2ceaf0d166c7 (cited), flemish-vlarem-ii-1995/p-9fa488ce669974468b0ae124 (context), flemish-vlarem-ii-1995/p-9fd6eb51f9a03d2f66c0ed78 (context), flemish-vlarem-ii-1995/p-fe5f12546ef3572901e53383 (cited), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (cited), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c","kind":"obligation","title":"VLAREM II art. 6.2.2.1.2 §§ 3-4 (part 6, version from 8 April 2025): complete separation of waste water and rainwater from roofs and paved surfaces is required when a separate sewer is (re)built, unless the implementation plan states otherwise, and for buildings existing before 1 February 2005 only if no pipes under or through the building are needed; rainwater is disposed of in decreasing priority by collection for reuse, infiltration on own land, buffering with delayed discharge to surface water or an artificial rainwater drain, and discharge into the street's rainwater pipe, and into the public sewer only when best available techniques allow none of these","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe5f12546ef3572901e53383","versionStart":"2025-04-08","quote":"§3. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in het uitvoeringsplan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe5f12546ef3572901e53383","versionStart":"2025-04-08","quote":"Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd. Onder bestaande gebouwen worden hier de gebouwen bedoeld die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet gevat worden door deze verordening."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09787f3f20b4f9d28d51b5c5","versionStart":"2025-04-08","quote":"§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"Owner or operator of a building or site whose waste water and rainwater are discharged under part 6 (and the contractor building its drainage).","evidenceIds":["e2","e4"]},"action":{"text":"Separates waste water and rainwater when a separate sewer is laid or relaid and disposes of rainwater in the stated order of priority.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Priority order: (1) collection for reuse; (2) infiltration on own land; (3) buffering with delayed discharge into surface water or an artificial rainwater drain; (4) discharge into the street's rainwater pipe (RWA); public sewer only if best available techniques allow none of these.","evidenceIds":["e4"]}],"exceptions":[{"text":"The implementation plan (uitvoeringsplan) may provide otherwise.","evidenceIds":["e2"]},{"text":"Existing buildings (built before 1 February 2005, entry into force of the regional regulation of 1 October 2004, or not covered by it) must separate only if no pipes have to be laid under or through the building.","evidenceIds":["e3"]}],"timing":[{"text":"Separation becomes due when a separate sewer is laid or relaid; article version from 8 April 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.2.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Part 6 of VLAREM II holds the general conditions for non-classified installations. Section 6.2.2 applies to the discharges listed in art. 6.2.2.1.1 (domestic wastewater, non-polluted rainwater and non-polluted dewatering water) in municipalities with a definitively adopted zoning plan (lk-a0aeede0-3e44-43cd-99b8-f90a41631124); this was read from the archived consolidation, not the authentic Gazette text.","The regional rainwater regulation (hemelwaterverordening) and municipal rules, which govern new construction in more detail, are not part of this source. Related: lk-7016b71a-2f4a-42a2-af92-000000000035 (ban on rainwater in the public sewer, different passage).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 6.2.2.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-510ca9060287ff28d3f6c841 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-09ecf265-ff63-4319-a40d-d952b59e93e8, lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-09ecf265-ff63-4319-a40d-d952b59e93e8, lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-09ecf265-ff63-4319-a40d-d952b59e93e8, lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-8a40a1b7bbd188ce192e4be8 (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
§2. De niet-toegankelijke leidingen worden aangelegd in een met fijnkorrelig inert materiaal aangevulde greppel. Deze greppel is vloeistofdicht en helt af naar een vloeistofdichte opvangput.
Dit systeem mag vervangen worden door een alternatief systeem dat naar voorkoming van bodem- of grondwaterverontreiniging dezelfde waarborgen biedt als dit systeem. Het alternatief systeem dient te worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige. Dit attest wordt ter inzage gehouden van de toezichthouder. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-14ba36fcaf5dffc883f50f19 (cited by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
ART. 5.6.1.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-de7c8eefa9398b2695673cf0 (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
§1. Met behoud van de toepassing van verdere bepalingen, worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij:
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-54a5bd2554a78bdd0e7f0b1c (context by lk-d846880d-4e4f-487e-adf1-13cabb2cd435, lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86, lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-09ecf265-ff63-4319-a40d-d952b59e93e8, lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§ 2. De lokalen worden alleen verwarmd door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen. In de lokalen geldt een rookverbod en worden geen werken verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Het rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen in de lokalen aangeplakt.
```

### flemish-vlarem-ii-1995 p-f1328fb63b2f550b740cbe3b (cited by lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
§6. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:
1° de producten opgeslagen in laboratoria;
2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;
3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting.
```

### flemish-vlarem-ii-1995 p-17d982d9f9ffcef5b6650671 (context by lk-fb32d46d-8fb5-45bc-afa3-1c717a2f3a86)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel en inzonderheid steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca, lk-d30cad33-827b-482b-991a-becb0cee16f4)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-c6a3338c6e1a5a4193a5d705 (context by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
ART 5.6.1.1.14. (vanaf 2025-01-01)
Het permanente lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwde lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-bf97da3164fc5d6b797e6b03 (cited by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
ART. 5.6.1.2.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-fe2c01143270fcbd855782fd (context by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (cited by lk-717a402e-0d99-4892-babf-6faaeb108460, lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-717a402e-0d99-4892-babf-6faaeb108460, lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-ab2bf27b160356dc1da3af6d (context by lk-717a402e-0d99-4892-babf-6faaeb108460, lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

```text
ART. 5.6.1.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° de brandbestrijdingsmiddelen;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-f44e99f616855a43b4e4b5c4 (cited by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
ART. 5.6.1.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f1464411fdb3e81d54f1ae06 (context by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.0
```

### flemish-vlarem-ii-1995 p-1613b673160c454a794a27f4 (cited by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-eb67fe4d13f2a5facaa8497b (context by lk-717a402e-0d99-4892-babf-6faaeb108460)

```text
ART. 5.6.1.3.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (cited by lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (cited by lk-17f651a4-b99a-4f3e-96dd-804b4736964d)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-17f651a4-b99a-4f3e-96dd-804b4736964d, lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-3b02e6b8ff43423a5e982793 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd.
```

### flemish-vlarem-ii-1995 p-4574510b363dd9071d29964f (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-vlarem-ii-1995 p-04422146e65b6097f298c58c (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-6dcc8da2eb557b61ef05032b (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-4c4111dd0b48a358102b8586 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-6c638511-1611-4d17-a2c1-48f80eabeaa7)

```text
ART. 5.6.1.2.6. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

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

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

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

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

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

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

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

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-75bcb3b5ae0c1632cc1f487f (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 5.50.0.2. (vanaf 2017-02-23)
Bij het opslaan van zout worden de nodige maatregelen getroffen:
1° om grondwater-, oppervlaktewater- en bodemverontreiniging en stofverspreiding maximaal te voorkomen;
2° om de gevolgen van een grondwater-, oppervlaktewater- of bodemverontreiniging of stofverspreiding tot een minimum te beperken.
Daartoe wordt het zout ofwel opgeslagen in een gesloten lokaal met vloeistofdichte vloer ofwel opgeslagen in open lucht op een vloeistofdichte, kuipvormig aangelegde vloer, verbonden met een opvangsysteem. Het hierin opgevangen water wordt met inachtname van de voorschriften van dit reglement en de desgevallend in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit vastgestelde bijzondere voorwaarden geloosd of verwijderd. Om stofverspreiding en insijpeling van hemelwater zoveel mogelijk te voorkomen wordt het zout bedekt met een zeildoek of doek uit soortgelijk materiaal.
```

### flemish-vlarem-ii-1995 p-9683c9433e5365c3527ece35 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
ART. 5.60.4. (vanaf 2017-02-23)
Op basis van de geologische en hydrogeologische toestand van de inplantingsplaats kan de vergunningverlenende overheid in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit maatregelen opleggen voor de opvolging van de grondwaterkwaliteit in de omgeving van de inrichting.
BIJLAGE 5.3.2. 36 (vanaf 2017-02-23)
36. Reinigen door inwendig wassen van recipiënten waarin stoffen zijn opgeslagen of getransporteerd (inrichtingen, vermeld in rubriek 2.2.6. van de indelingslijst):
parameters in mg/1, tenzij het anders vermeld is
ondergrens pH pH-eenheid | 6,5
bovengrens pH pH-eenheid | 9,0
temperatuur ° C | 30,0
zwevende stoffen | 60,0
bezinkbare stoffen ml/l | 0,5
perchloorethyleenextraheerbare apolaire stoffen | 5,0
anionische oppervlakteactieve stoffen | 3,0
olie en vet | n.v.w.b.
BZV mg O2/l | 25
vrije cyanide | 0,10
CZV mg O2/l | 500 en een voortschrijdend 10-daags gemiddelde van 300 voor bedrijven die chemicaliën reinigen 150 voor andere bedrijven (uitsluitend voedingsproducten of inerte bulkstoffen en voor vatenreinigers)
fenolen | 0,5
totaal stikstof | 60 voor bedrijven die chemicaliën reinigen 15 voor andere bedrijven (uitsluitend voedingsproducten of inerte bulkstoffen en voor vatenreinigers)
totaal fosfor | 5 voor tankreiniging 2 voor vatenreiniging
totaal anorganisch gebonden fluoride | 15,0
```

### flemish-vlarem-ii-1995 p-4de1ed23b0f3031e05cee4a4 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
organische fosforesters | verbod voor vatenreiniging
totaal arseen | 0,05
totaal koper | 0,2
totaal mangaan | 1,0
totaal nikkel | 0,5
totaal tin | 2,0
totaal zilver | 0,02
totaal aluminium | 6,0
chroom VI | 0,05
totaal chroom | 0,3
totaal ijzer | 6,0
totaal lood | 0,1
totaal zink | 2
totaal cadmium | 0,01
totaal kwik | 0,001
boor | 10
totaal kobalt | 0,03 tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, met een maximum van 0,2
EOX | maximum: 0,2 voortschrijdend 10 daags gemiddelde: 0,1
totaal MAK | 0,02
PAK (16 van EPA) | 0,001
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-6c638511-1611-4d17-a2c1-48f80eabeaa7, lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-1e7231f6be7d459387cb735e (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.1.3.1. (vanaf 2025-01-01)
De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-3354a2dfe06f314e9676a50d (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.1.3.3. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd
```

### flemish-vlarem-ii-1995 p-b89317f59c41315858f20f74 (context by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

```text
§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-714f2221e0e89fdcf5244271 (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-6c638511-1611-4d17-a2c1-48f80eabeaa7)

```text
ART. 5.17.4.2.6. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92, lk-6c638511-1611-4d17-a2c1-48f80eabeaa7, lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-f809e4d717a0251868026453 (context by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

```text
§2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is het verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in vaste houders aan te leggen in kelders, in bovengrondse lokalen, rechtstreeks onder een gebouw of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
Het is verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan te leggen in kelderverdiepingen.
```

### flemish-vlarem-ii-1995 p-1a9578bb24cdca5cb7a4eb6e (cited by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

```text
ART. 5.17.4.3.3. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-86de77c570fa47688dc2326d (context by lk-78c9a23a-d09c-4bdf-9ca7-991a8bf25e92)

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

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-6c638511-1611-4d17-a2c1-48f80eabeaa7, lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-6c638511-1611-4d17-a2c1-48f80eabeaa7, lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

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

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-1644167d-c14d-4d52-9ea0-b28ba0344edd)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-00f16439f7fb449d4b3385dc (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§6. In tankenparken met bestaande houders, vermeld in paragraaf 1, die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
```

### flemish-vlarem-ii-1995 p-1e168ef950382a312c910573 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (cited by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-09ecf265-ff63-4319-a40d-d952b59e93e8)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-38712ff1d1888cf6e9c0c7f4 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Regelmatig controleert de exploitant in de peilputten het grondwater op de aanwezigheid van verontreiniging.
Voor tankenparken wordt, ten minste om de twee jaar, een grondwateronderzoek uitgevoerd conform de methode vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant, met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het voormelde laboratorium zelf. De goedkeuring is geldig voor maximaal drie jaar en wordt uitgevoerd conform een code van goede praktijk.
De exploitant meldt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in het tweede lid, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
```

### flemish-vlarem-ii-1995 p-5727c4816cc103089e9f2a2c (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.14. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-c1820457c7641312c85cab86 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen.
Dit onderzoek omvat indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;
3° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder volgens bijlage 5.17.4;
4° het onderzoek van de algemene staat van de installatie, omvattende
a) het opsporen van lekken en lekaanwijzingen;
b) het onderzoek van de staat van de platen, de verbindingen en de stompen van de houder;
c) het onderzoek van de staat van de toebehoren als: afsluiters, temperatuur-, druk-, niveaumeting en aarding;
d) het onderzoek van de drukbeveiligings- en alarmtoestellen;
e) het onderzoek van de staat van de buitenbekleding, hetzij de schildering of de isolatie;
f) het onderzoek van de funderingen of steunblokken met het oog op de stabiliteit en de afwatering;
g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;
h) het onderzoek van de staat van de leidingen en de toebehoren binnen de inkuiping.
Bovendien wordt voor verticale houders:
a) waar nodig, een niet-destructief onderzoek uitgevoerd op de mantel en de dakplaten van de houders om de plaatdikte en eventuele corrosie, zowel in- als uitwendig te bepalen;
b) op vraag van de milieudeskundige of de bevoegde deskundige de zetting bepaald, door de hoogte te meten van een aantal gelijkmatig over de omtrek van de bodemrand verdeelde punten.
i) het onderzoek van de staat van de eventueel aanwezige emissiebeperkende maatregelen, met uitzondering van intern vlottende daken.
j) een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-085f82ec373050ef6fec98f5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd.
In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is.
Het algemene onderzoek omvat:
1° het beperkt onderzoek, vermeld in paragraaf 1;
2° het onderzoek op de staat van de binnenwand;
3° voor verticale houders omvat het onderzoek bovendien:
a) het onderzoek van de staat van het vakwerk en de inwendige toebehoren zoals afsluiters, verwarmingsspiralen, dak- en bodemwateraflaten en afdichtingen van de vlottende daken;
b) het onderzoek van de bodemplaten voor het opsporen van in- en uitwendige corrosie;
c) het onderzoek van bodemvervorming en eventueel het opmeten van het profiel;
4° een drukproef op de eventuele verwarmingspijpen.
Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd.
Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Elk deelonderzoek wordt uitgevoerd volgens een code van goede praktijk aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-06ff185623b00c193c398d18 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§3. De periodieke onderzoeken worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-f8087dcd65b95b70472648a5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
```

### flemish-vlarem-ii-1995 p-1bbe4a3d0b85997d8d9927e2 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.15. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-599b3be0ed38b2c2bf51e60c (context by lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
ART. 5.6.1.3.16. (vanaf 2025-01-01)
Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen. De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-79d652f0e63ca83410c6a23e (cited by lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
ART. 5.6.1.3.19. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-968c4f301acbc7ed3dced8ac (context by lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§1. Als lekken worden vastgesteld treft de exploitant de nodige maatregelen om explosiegevaar te voorkomen en om verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-7effc43565faaf2df9cda26a (cited by lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c277a5d3b6437fbc31e032ca (cited by lk-3d6f574b-bb6d-4582-bcf9-f174026bc25a, lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen.
```

### flemish-vlarem-ii-1995 p-12b3b020f55841c39f8fa13a (context by lk-9d4b55a7-4c04-4500-bd1a-1c8a07f63f96)

```text
ART. 5.16.8.2. (vanaf 2025-01-01)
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

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (cited by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (context by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

### flemish-vlarem-ii-1995 p-5e75c9b3a7d2fea8074c69f0 (context by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3)

```text
§ 2. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of dit besluit is de installatie en het gebruik van een geijkte weegbrug met automatische registratie ver­plicht. De ijking gebeurt overeenkomstig de wet van 16 juni 1970 betreffende de meeteenheden, de meet­standaarden en de meetwerktuigen. De toegang van de aanvoerende vracht­wagens is slechts toegelaten over de in werking zijnde weegbrug.
```

### flemish-vlarem-ii-1995 p-f01e6967e8f867c828a14ee3 (cited by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 3. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag de normale aan- en afvoer van uitgegraven bodem niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-9dbc311dc4377347ab0ec79d (cited by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd:
1° voor wat betreft de aanvoer:
a) het volgnummer, de datum en het uur van de aan­voer van de uitgegraven bodem;
b) de herkomst en oorsprong van de uitgegraven bo­dem;
c) de vervoerder van de uitgegraven bodem;
d) de hoeveelheid aangevoerde uitgegraven bodem;
e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aange­voer­de uitge­graven bodem.
2° voor wat betreft de opslag: de plaats waar de gele­verde partij opgeslagen ligt.
3° voor wat betreft de afvoer:
a) de bestemming van de uitgegraven bodem;
b) de vervoerder van de uitgegraven bodem;
c) de hoeveelheid aangevoerde uitgegraven bodem;
```

### flemish-vlarem-ii-1995 p-6315285850799b5a0a4d0dbc (context by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 3. Metingen zijn niet vereist op afgaskanalen waar­voor na­behandelingsapparatuur aan het einde van de pijp niet nood­zakelijk is om te voldoen aan de bepa­lingen van dit hoofdstuk en indien vol­doende gege­vens beschikbaar zijn om de toetsing zoals be­paald in 5.59.3.2, § 2, 3° uit te voeren.
```

### flemish-vlarem-ii-1995 p-634158af578cbcebdf4d139b (cited by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
ART. 5.61.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e34e35e36fab786bdbe3d08f (context by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 1. Uitgegraven bodem mag slechts wor­den aanvaard op voorwaarde dat de oorsprong en de herkomst ervan bekend zijn en de samenstelling is vastgelegd overeenkomstig het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming.
De uitgegraven bodem wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-3c3aced08615a1cc32c86673 (context by lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3, lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 4. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen :
1° het volgnummer, de datum en het uur van de aanvoer;
2° de herkomst en de oorsprong;
3° de vervoerder;
4° de aangevoerde hoeveelheid;
5° opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
```

### flemish-vlarem-ii-1995 p-c368ad7a33ca8426fd167809 (context by lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8)

```text
§ 5. Op basis van de geo- en hydrogeologische toe­stand van de inplantings-plaats kan de vergunningver­lenende over­heid in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit maatregelen opleggen ter opvolging van de grondwaterkwaliteit in de omgeving van de inrichting.
```

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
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

