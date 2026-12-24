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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7

- inputSha256: `3bf8fdfe2144bea99fa9869aa925f1dd327301105705edcf3b544e494a7e16d8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-3b02e6b8ff43423a5e982793 (cited), flemish-vlarem-ii-1995/p-4574510b363dd9071d29964f (cited), flemish-vlarem-ii-1995/p-04422146e65b6097f298c58c (context), flemish-vlarem-ii-1995/p-6dcc8da2eb557b61ef05032b (cited), flemish-vlarem-ii-1995/p-4c4111dd0b48a358102b8586 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (cited), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (context), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-54a5bd2554a78bdd0e7f0b1c (context), flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9eaa6417147cdff8f336ea07 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1fd32894eb36b151289094b8 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-fd14e126b5b4dc90e1e4c924 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1f6cab54b9d3276c5de7db07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-55384e9302af0fade33f4296 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-94685b02084e8f0c26e0d414 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9605224d7d94ec365bbf7bcb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6075b4814e3c1b62ed9676ad (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-031d37c4d7eed075efe82da0 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b0062133dd32db440003ca3b (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-2b4b3c12820702c9add7a35b (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5fb256ca445ec7079d9cddf6 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-32d4b3698e44e1d2a2bdca65 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-17076f72a32c46f146b4c94e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0d123e7e326b4592d3bf96e1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-daf2873f6abe2a59dd2d465d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bfc0744fcab91da631835b5e (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-e52d9819ca6f6b5fd4fdc16c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-5aa7cf2c90f622cf66d05980 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-1f0c486c4d98907898616366 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7","kind":"obligation","title":"VLAREM II art. 5.6.1.2.5 §§ 3, 5, 6 and 8 (version from 1 January 2025; section 5.6.1, rubric 6.4 storage of flammable liquids ('brandbare vloeistoffen'), underground tanks placed in a pit): the pit is built according to annex 5.17.6 or an equivalent code of good practice accepted by an expert, its walls do not touch party walls, it serves no other purpose and only the pipes of its tanks pass through it, a free space of at least 50 cm surrounds a tank of more than 2,000 l, and a prefabricated concrete cylinder with a single-walled metal tank is allowed only for flammable liquids for heating buildings up to 5,300 l built to an accepted prototype; the construction and installation rules do not apply to existing tanks (art. 5.6.1.2.11) or to tanks first classified on 1 June 2015 (art. 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b02e6b8ff43423a5e982793","versionStart":"2025-01-01","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4574510b363dd9071d29964f","versionStart":"2025-01-01","quote":"§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dcc8da2eb557b61ef05032b","versionStart":"2025-01-01","quote":"§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9fb10f1e3e08219f3e41c81","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.1. (vanaf 2015-06-01)"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)"},{"id":"e23","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e24","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1fd32894eb36b151289094b8","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e25","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1f6cab54b9d3276c5de7db07","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e26","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-55384e9302af0fade33f4296","quote":"§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e27","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9605224d7d94ec365bbf7bcb","quote":"§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e28","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b0062133dd32db440003ca3b","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e29","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-32d4b3698e44e1d2a2bdca65","versionStart":"2019-10-01","quote":"In artikel 5.6.1.2.11, § 6, en in artikel 5.6.1.3.17, § 5, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"afstandsregels\" vervangen door het woord \"scheidingsafstanden\"."},{"id":"e30","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-daf2873f6abe2a59dd2d465d","quote":"Vanaf 1 juni 2015 wordt in bijlage 5.17.6 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de woorden “P1- en/of P2-produkten” vervangen door de woorden “gevaarlijke vloeistoffen van groep 1”."},{"id":"e31","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-5aa7cf2c90f622cf66d05980","versionStart":"2017-02-23","quote":"In punt 6 van bijlage 5.17.6 bij hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e32","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"Operator of a storage of flammable liquids ('brandbare vloeistoffen') classified under rubric 6.4 in an underground tank placed in a pit (groeve) (section 5.6.1).","evidenceIds":["e6","e2"]},"action":{"text":"Builds the pit according to annex 5.17.6 without its walls touching party walls, uses it only to house the tanks and lets only the pipes needed to operate those tanks pass through it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A tank with a capacity above 2,000 l has a free space of at least 50 cm around it so it can be inspected.","evidenceIds":["e4"]},{"text":"A prefabricated construction of a concrete cylindrical tank containing a single-walled metal tank is allowed only for flammable liquids intended for heating buildings, up to 5,300 l water capacity, if both parts are built to a prototype accepted by an environmental expert for gas or dangerous-substance tanks or a competent expert.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of following annex 5.17.6, the pit may be built according to any other equivalent code of good practice accepted by an environmental expert recognised in the discipline of containers for gases or hazardous substances or by a competent expert (annex 5.17.6, point 7).","evidenceIds":["e16"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2; the second paragraph brings back stores in such places meant for regular short-term storage).","evidenceIds":["e7"]},{"text":"The distance and ban rules and the provisions of the section on the construction and installation of the tanks, their pipes and filling point do not apply to existing tanks: tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993 (art. 5.6.1.2.11 §§ 1-2). A replacement tank meets all rules of the decree except the separation distances (§ 6).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Underground tanks of flammable liquids not classified before 1 June 2015 and classified from that date in rubric 6.4 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.6.1.2.12 § 1); a replacement tank meets all rules of the section except the distance and ban rules and the separation distances (§ 4).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Article versions from 1 January 2025 (arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12).","evidenceIds":["e1","e12","e14"]}],"quantities":[{"text":"Free space at least 50 cm for tanks above 2,000 l; prefab heating-fuel construction at most 5,300 l.","evidenceIds":["e4","e5"]}],"limitations":["Split from lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2 (LR5 improvement 2026-12-15), which joined this article with art. 5.17.4.2.5 (rubric 17 dangerous liquids); the regimes have different scope articles, existing-tank definitions and wording, and are now separate records. Sibling successor: lk-0b77502a-857e-4527-bca9-97f3298afdb3.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 are shown in the version 'vanaf 2025-01-01', and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists them from that date; force rests on that consolidation, and the Official Gazette amending decree was not read.","Which regime applies to a depot tank depends on its classification and CLP labelling: section 5.6.1 covers 'brandbare vloeistoffen' of rubric 6.4 (liquids without a CLP hazard pictogram, or liquid fuels without GHS02, each with a flash point above 60 °C up to 250 °C), section 5.17.4 dangerous liquids of rubric 17 (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the environmental permit may set other or additional conditions.","Annex 5.17.6 itself (materials, stability, water- and liquid-tightness, filling) is proposed in lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7; only its point 7 is quoted here. Art. 5.6.1.2.5 §§ 1, 2, 4 and 7 (manufacture and identification plate, permanent leak detection, facilities at the lowest point of the pit, measures against vehicles and loads over the pit) were read and are not claimed here. Art. 5.6.1.2.11 §§ 3-5 (first general inspection and later equipment of existing tanks) and art. 5.6.1.2.12 §§ 2-3 and 5-6 were read and are not claimed. Art. 3.1.1 § 5 (siting rules and the CLP adaptation) was not analysed for these pit rules.","LR5 improvement 2026-12-15: the existing-tank exception (art. 5.6.1.2.11 §§ 1-2 and 6), the exemption for tanks first classified on 1 June 2015 (art. 5.6.1.2.12 §§ 1 and 4), the scope article 5.6.1.1.1 with its transport exclusion and the equivalent-code option of annex 5.17.6, point 7, were added, which the original lacked.","For Flie: a store or asset record could show these pit rules as an office reminder; Flie does not classify a tank or decide that it is existing or compliant.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Successor for art. 5.6.1.2.5 (rubric 6.4) of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e17","e18","e19","e20","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32"],"note":"Art. 158 of the decree of 16 May 2014 inserted chapter 5.6 from 1 June 2015 and already contains the pit rules and exemptions in the quoted wording, apart from two details: the permit had its old name until 23 February 2017, and art. 5.6.1.2.11 § 6 (tanks that replace existing tanks) said \"afstandsregels\" instead of \"scheidingsafstanden\" until 1 October 2019. The version of art. 5.6.1.2.5 from 1 January 2025 changed only §§ 1 and 2. The quoted opening sentence of annex 5.17.6 is not touched by the archived changes of that annex from 1 June 2015 and 23 February 2017. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5

- inputSha256: `572e2aa423746e28fc6dc9b2f4572aaf6bd4c501c8ae58a79c253b2341a5d492`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c4d1b28b2b7abce02ecdf3bc (context), procurement-execution-rules-2013/p-25bb6a3e15f27d3a6791055e (cited), procurement-execution-rules-2013/p-6b2495e4770a37a2bfa81cbd (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5","kind":"deadline","title":"Royal decree of 14 January 2013, art. 151: a change order in a public service contract is given in writing, an oral order counts as written if the service provider reports it to the leading official within forty-eight hours by registered or equivalent dated electronic sending and the authority does not refute it within three working days of receipt; a price change is proposed by the provider by registered or equivalent dated electronic sending within thirty days of the valid change orders; the provider continues the services without interruption","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de uitsluiting van iedere verlenging van de termijn."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"actor":{"text":"Contracting authority (gives change orders) and service provider (reports oral orders, proposes price changes and continues the services) of a public service contract.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Each change order is given in writing; the service provider proposes any change of the contract price, by registered sending or by electronic sending that equally guarantees the exact date, within thirty days from the date on which the change orders were validly given; the provider must continue the services without interruption despite disputes about new prices.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"An oral order is treated as a written one only if the service provider reported it to the leading official within forty-eight hours by registered sending or by electronic sending that equally guarantees the exact date, and the contracting authority did not refute it within three working days from receipt of that letter.","evidenceIds":["e2","e3","e4"]},{"text":"The flat compensation of ten percent of the reduction applies only to fixed or minimum services, where the ordered changes lead to one or more settlements that together reduce the fixed or minimum quantities.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Forty-eight hours for the provider's report of an oral order; three working days for the authority's refutation; thirty days for the price proposal.","evidenceIds":["e2","e3","e5"]},{"text":"The ten-percent flat compensation (art. 151 § 5) was inserted by royal decree of 7 February 2014, in force 3 March 2014.","evidenceIds":["e11"]},{"text":"The written order, settlement or rider states either an extension of the performance period based on the higher contract amount and the nature of the changes and additional services, or the exclusion of any extension.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Flat compensation of ten percent of the reduction of the fixed or minimum quantities, whatever the final contract amount.","evidenceIds":["e9"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 151 only (change orders and price proposals)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: art. 151 only (change orders and price proposals)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 151. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36

- inputSha256: `400f71c98b764e9dd9a2e2bab7db581d90ded18e0c4a41baec440c2fbbd48247`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (context), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (context), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (cited), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (context), flemish-vlarem-ii-1995/p-63760dffdb558c0babdaa1c1 (context), flemish-vlarem-ii-1995/p-ff4b6a4e009c3c82c3d3037f (cited), flemish-vlarem-ii-1995/p-be6e023e597e4fd96d7edcff (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-4ef0d29e748837a39c610a2c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-508f6b4595fb33da7d04b83c (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-110d90c4f0db2bec88998a8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 § 4 (version from 4 October 2014): without prejudice to the outdoor limits of §§ 1-3, a new class 1 or 2 installation, or a change of an existing class 1 or 2 installation, that shares a wall or floor with inhabited rooms limits its specific indoor noise, measured in those rooms with windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A); under art. 4.5.1.1 § 2 not during actual building, demolition or road works and unless the decree sets other provisions for a category of installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"| Richtwaarden in dB(A) voor binnenshuis\nGebied | overdag | ‘s avonds | ’s nachts\n1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25\n2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31\nwoongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"BIJLAGE 2.2.2. (vanaf )"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"(ing. BVR 19 januari 1999, art. 265, I: 1 mei 1999)]"},{"id":"e11","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"ART 20. (vanaf 2017-02-23)"},{"id":"e12","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a change of an existing class 1 or 2 installation, that shares a wall or floor with inhabited rooms.","evidenceIds":["e1","e2"]},"action":{"text":"Limits the specific indoor noise of the installation, measured in the inhabited rooms with windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A).","evidenceIds":["e3"]},"conditions":[{"text":"The installation shares a wall and/or floor with inhabited rooms; the rule applies in addition to the outdoor limits of §§ 1-3.","evidenceIds":["e2"]},{"text":"Measured in the inhabited rooms with windows and doors closed.","evidenceIds":["e3"]},{"text":"Art. 4.5.1.1 § 2 (version from 26 November 2022): section 4.5.3 applies unless the decree sets other provisions for certain categories of installations.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 4.5.1.1 § 2: section 4.5.3 does not apply during the actual building, demolition or road works (eigenlijke bouw-, sloop- of wegenwerken).","evidenceIds":["e5"]}],"quantities":[{"text":"Annex 2.2.2 indoor guide values minus 3 dB(A).","evidenceIds":["e3"]},{"text":"Annex 2.2.2 indoor guide values in dB(A) (day / evening / night): rural and holiday-residence areas 30/25/25; industrial, service and public-facility areas 36/31/31; residential and all other areas 33/28/28.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Section 4.5.3 is headed ‘Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2’.","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.5.3.1 in its version from 4 October 2014 and art. 4.5.1.1 in its version from 26 November 2022 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read. Annex 2.2.2 is cited in its version without a start date (inserted by the decree of 19 January 1999 from 1 May 1999).","The day, evening and night periods were not read for this record. The outdoor limit of §§ 1-3 and 5 is stated in lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02.","What counts as actual building, demolition or road works, and which categories of installations have other provisions elsewhere in the decree, was not researched; construction works on a site are not, as such, classified installations, and this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1e9b9015-0166-45d9-adf1-691ab5e839e0, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the indoor limit of § 4 with the chapter scope of art. 4.5.1.1 § 2. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e6","e7","e9","e10","e11","e12"],"note":"Art. 4.5.3.1 is printed in its version from 4 October 2014. Art. 4.5.1.1 § 2 was replaced from 23 February 2017 (art. 20 of the decree of 10 February 2017) and from then applied section 4.5.3 with the same exclusion for actual building, demolition or road works. The version from 26 November 2022, quoted here, also names section 4.5.5, on which this record does not rely. The quoted annex 2.2.2 has a heading without a date; the note under its table says that it was inserted with effect from 1 May 1999. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b77502a-857e-4527-bca9-97f3298afdb3

- inputSha256: `bb34f22d03022e8e5703b797841bb126129977405f0285c17bb10c04d6658f21`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context), flemish-vlarem-ii-1995/p-7b68ed1ec3ef91166413cf7a (cited), flemish-vlarem-ii-1995/p-d1b1b35c1aab2303c9696856 (cited), flemish-vlarem-ii-1995/p-b3784556879cdd56a2093b1d (cited), flemish-vlarem-ii-1995/p-3c832ac7891231cca154d487 (context), flemish-vlarem-ii-1995/p-b89317f59c41315858f20f74 (cited), flemish-vlarem-ii-1995/p-714f2221e0e89fdcf5244271 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (context), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cb61e6c6bf152134f3967db (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d79843a422a20cd31df8f708 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-2066abc0cb4ccb55f3260cb9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0e750cff379292e46eb2c889 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8a75e41d956ed890a93bfbaa (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-5894321e730346c046fa7e02 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-34b6335e493a5c5abb9e05d4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-5efbec4bf3989b8fbc0f3dd5 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a11e300b000b0e075380ed75 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-dae1bedaa09ce26d3f7d7b0f (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-89847a82fe35d1f103cd8723 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-bffd766c578d12eea3644a2d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-027b04894b0dd4a6daf91966 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e0c19538501f2c090de0ecbb (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d64add1b5dc1e4c50ff618aa (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0d123e7e326b4592d3bf96e1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-daf2873f6abe2a59dd2d465d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bfc0744fcab91da631835b5e (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-e52d9819ca6f6b5fd4fdc16c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-5aa7cf2c90f622cf66d05980 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-1f0c486c4d98907898616366 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b77502a-857e-4527-bca9-97f3298afdb3","kind":"obligation","title":"VLAREM II art. 5.17.4.2.5 §§ 3, 5-7 and 9 (version from 1 January 2025; section 5.17.4, rubric 17 storage of dangerous liquids, underground tanks placed in a pit): the pit is built according to annex 5.17.6 or an equivalent code of good practice accepted by an expert, its walls do not touch party walls, it serves no other purpose and only the pipes of its tanks pass through it, a free space of at least 50 cm surrounds a tank of more than 2,000 l, a pit for group 1 dangerous liquids is filled unless the permit says otherwise (at least 30 cm between tank and wall), and a prefabricated concrete cylinder with a single-walled metal tank is allowed only for group 2 liquids for heating buildings up to 5,300 l built to an accepted prototype; the construction and installation rules do not apply to existing tanks (art. 5.17.4.2.11) or to tanks first classified on 1 June 2015 (art. 5.17.4.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7b68ed1ec3ef91166413cf7a","versionStart":"2025-01-01","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Alleen de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1b1b35c1aab2303c9696856","versionStart":"2025-01-01","quote":"§6. Wanneer de houder een inhoud heeft die groter is dan 2000 l, is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3784556879cdd56a2093b1d","versionStart":"2025-01-01","quote":"§7. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.\nAls de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b89317f59c41315858f20f74","versionStart":"2025-01-01","quote":"§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)"},{"id":"e27","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e28","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d79843a422a20cd31df8f708","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e29","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-0e750cff379292e46eb2c889","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Alleen de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e30","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8a75e41d956ed890a93bfbaa","quote":"§6. Wanneer de houder een inhoud heeft die groter is dan 2000 l, is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e31","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-5894321e730346c046fa7e02","quote":"§7. Tenzij anders vermeld in de milieuvergunning, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1."},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-5efbec4bf3989b8fbc0f3dd5","quote":"§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e33","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-89847a82fe35d1f103cd8723","versionStart":"2017-02-23","quote":"In artikel 5.17.4.2.5, § 7, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e34","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-e0c19538501f2c090de0ecbb","versionStart":"2025-01-01","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e35","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-daf2873f6abe2a59dd2d465d","quote":"Vanaf 1 juni 2015 wordt in bijlage 5.17.6 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de woorden “P1- en/of P2-produkten” vervangen door de woorden “gevaarlijke vloeistoffen van groep 1”."},{"id":"e36","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-5aa7cf2c90f622cf66d05980","versionStart":"2017-02-23","quote":"In punt 6 van bijlage 5.17.6 bij hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e37","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"Operator of a storage of dangerous liquids classified under rubric 17 in an underground tank placed in a pit (groeve) (section 5.17.4).","evidenceIds":["e7","e2"]},"action":{"text":"Builds the pit according to annex 5.17.6 without its walls touching party walls, uses it only to house the tanks and lets only the pipes needed to operate those tanks pass through it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A tank with a capacity above 2,000 l has a free space of at least 50 cm around it so it can be inspected.","evidenceIds":["e4"]},{"text":"For group 1 dangerous liquids the pit is filled unless the environmental permit says otherwise; a filled pit keeps at least 30 cm between tank and pit wall and takes annex 5.17.6 into account.","evidenceIds":["e5"]},{"text":"A prefabricated construction of a concrete cylindrical tank containing a single-walled metal tank is allowed only for group 2 dangerous liquids intended for heating buildings, up to 5,300 l water capacity, if both parts are built to a prototype accepted by an environmental expert for gas or dangerous-substance tanks or a competent expert.","evidenceIds":["e6"]}],"exceptions":[{"text":"Instead of following annex 5.17.6, the pit may be built according to any other equivalent code of good practice accepted by an environmental expert recognised in the discipline of containers for gases or hazardous substances or by a competent expert (annex 5.17.6, point 7).","evidenceIds":["e19"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the regulation (art. 5.17.4.1.2 § 2).","evidenceIds":["e8"]},{"text":"The distance and ban rules and the provisions of the section on the construction and installation of the tanks, their pipes and filling point do not apply to existing tanks: for groups 1 and 2, tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993, and gas oil or heating oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995; for group 3, tanks permitted on 1 May 1999 (or with a renewal application then pending) (art. 5.17.4.2.11 §§ 1-3). A replacement tank meets all rules of the decree except the separation distances (§ 7).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Underground tanks of dangerous substances not classified before 1 June 2015 and classified from that date in rubric 17.2 or 17.3 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.17.4.2.12 § 1); a replacement tank meets all rules of the chapter except the distance and ban rules and the separation distances (§ 4).","evidenceIds":["e17","e18"]}],"timing":[{"text":"Article versions from 1 January 2025 (arts. 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12).","evidenceIds":["e1","e15","e17"]}],"quantities":[{"text":"Free space at least 50 cm for tanks above 2,000 l; at least 30 cm between tank and wall in a filled pit; prefab heating-fuel construction at most 5,300 l.","evidenceIds":["e4","e5","e6"]}],"limitations":["Split from lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2 (LR5 improvement 2026-12-15), which joined this article with art. 5.6.1.2.5 (rubric 6.4 flammable liquids); the regimes have different scope articles, existing-tank definitions and wording (pit filling only here; prefab for group 2 here and for 'brandbare vloeistoffen' there), and are now separate records. Sibling successor: lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12 are shown in the version 'vanaf 2025-01-01', and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists them from that date; force rests on that consolidation, and the Official Gazette amending decree was not read.","The liquid groups 1-3 are defined in art. 1.1.2 (not quoted); which regime applies to a depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the environmental permit may set other or additional conditions.","Annex 5.17.6 itself (materials, stability, water- and liquid-tightness, filling) is proposed in lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7; only its point 7 is quoted here. Art. 5.17.4.2.5 §§ 1, 2, 4 and 8 (manufacture and identification plate, permanent leak detection, facilities at the lowest point of the pit, measures against motor vehicles and loads over the pit) were read and are not claimed here. Art. 5.17.4.2.11 §§ 4-6 and art. 5.17.4.2.12 §§ 2-3 and 5-6 were read and are not claimed.","LR5 improvement 2026-12-15: the existing-tank exception (art. 5.17.4.2.11 §§ 1-3 and 7), the exemption for tanks first classified on 1 June 2015 (art. 5.17.4.2.12 §§ 1 and 4), the scope article 5.17.4.1.1, the transport exclusion of art. 5.17.4.1.2 § 2 and the equivalent-code option of annex 5.17.6, point 7, were added, which the original lacked.","For Flie: a store or asset record could show these pit rules as an office reminder; Flie does not classify a tank or decide that it is existing or compliant.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Successor for art. 5.17.4.2.5 (rubric 17) of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e20","e21","e22","e23","e24","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37"],"note":"Art. 271 of the decree of 16 May 2014 replaced section 5.17.4 from 1 June 2015 and already contains the pit rules and exemptions in the quoted wording, except that § 7 and the exemptions used the old name of the permit until 23 February 2017. The version of art. 5.17.4.2.5 from 1 October 2019 changed one word in § 8 and the version from 1 January 2025 changed only §§ 1 and 2; this record states none of these. The quoted opening sentence of annex 5.17.6 is not touched by the archived changes of that annex from 1 June 2015 and 23 February 2017. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3

- inputSha256: `43a364bf140cac5fcd0f64d90a8492a45bf05cf1cf6003c9d0c4fd5f51fe66cd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-753a0f5c3cc660c4dd19e5b3 (cited), flemish-vlarem-ii-1995/p-ba93d4597bab6d768083e3e6 (cited), flemish-vlarem-ii-1995/p-71b1f284221cf267c07fe95b (context), flemish-vlarem-ii-1995/p-2891c03bb3f592263ca93097 (cited), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-8fedee67080b277e8e2714c6 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f815137d2214d3958c36dae6 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bf051aaaaa3a5d276107be48 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6c12e1a40cac233d429240c6 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d231159b672c06a6c6ab57cd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1d140083a3bf72959ba7b67e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-09f1dd56d00f3a4009276669 (context), flemish-permit-government-decree-2015/p-4c98356f99a2da63cb233fcc (context), flemish-permit-government-decree-2015/p-77474c0f6836562cba0875e5 (cited), flemish-permit-government-decree-2015/p-6ed65f47c9222171d32afcdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.14 § 2 (version from 1 June 2015), stores of dangerous gases in fixed tanks (rubric 17.1.2.2) holding group 1 or group 2 gases: sewer pits or connections to the sewers are forbidden in the zone of § 1, unless they are fitted with an air trap whose operation is ensured in all circumstances","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba93d4597bab6d768083e3e6","versionStart":"2015-06-01","quote":"§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753a0f5c3cc660c4dd19e5b3","versionStart":"2015-06-01","quote":"§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2891c03bb3f592263ca93097","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.14. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bf051aaaaa3a5d276107be48","quote":"§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is."},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1d140083a3bf72959ba7b67e","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-77474c0f6836562cba0875e5","versionId":"1284036","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator of a store classified under rubric 17.1.2.2 holding group 1 or group 2 gases (the ban is worded impersonally).","evidenceIds":["e1","e4"]},"action":{"text":"Has no sewer pits or sewer connections in the zone, unless they are fitted with an air trap that works in all circumstances.","evidenceIds":["e4"]},"conditions":[{"text":"The store of dangerous gases in fixed tanks is classified under rubric 17.1.2.2; the subsection applies without prejudice to the royal decree of 21 October 1968 on liquefied commercial propane and butane stores. Stores existing on 1 May 1999 are outside the subsection except as art. 5.17.3.3.17 provides, and that article keeps arts. 5.17.3.3.13 to 5.17.3.3.15 applicable to them.","evidenceIds":["e1","e2","e3"]},{"text":"The zone is that of § 1: around stores of gases of group 1 or 2, bounded by the distances of art. 5.17.3.3.3.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Sewer pits or connections fitted with an air trap whose operation is ensured in all circumstances are allowed.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-9db3e2db-4232-487c-a2da-6b2cab3605d1, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.3.14 § 2 ban on sewer pits in the zone. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.3.13 to 5.17.3.3.15 in their versions from 1 June 2015, art. 5.17.3.3.1 in its version from 4 October 2014 and art. 5.17.3.3.17 in its version from 23 February 2017 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: subsection 5.17.3.3 applies to stores of dangerous gases in fixed tanks classified under rubric 17.1.2.2 (art. 5.17.3.3.1 § 1); the rubric (annex 1, p-eebc543041c06a7aaa448dce) excludes stores of pressure vessels that are part of compressors and buffer vessels, and its classes were not restated here. The subsection does not apply to stores existing on 1 May 1999 except as art. 5.17.3.3.17 provides (§ 2); art. 5.17.3.3.17 names arts. 5.17.3.3.13, 5.17.3.3.14 and 5.17.3.3.15 among the provisions such existing stores must meet, so the existing-store rule is not an exemption from them. The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The environmental permit may set other or additional conditions.","The zone is bounded by the distances of art. 5.17.3.3.3, which sets distances only for gases other than liquefied commercial propane and butane in fixed unrefrigerated tanks (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002); for LPG, art. 5.17.3.3.10 § 1, 1° points to art. 3 of the royal decree of 21 October 1968 (lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081), whose force in Flanders is disputed (Justel records its repeal for the Flemish Community from 1 January 1993; Council of State judgment no. 52.260 of 16 March 1995 annulled the repealing VLAREM II decree of 7 January 1992, and its publication is not shown). Reading A: the 1968 decree and its zone apply; reading B: they do not, or not fully. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the size of the zone for LPG is unknown here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","Relevance: groundworks or sewer connections near a fixed gas tank; the size of the zone for LPG is unknown here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9db3e2db-4232-487c-a2da-6b2cab3605d1","evidenceIds":["e4"],"note":"Atomic successor: art. 5.17.3.3.14 § 2 (sewer pits and connections in the zone)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Art. 265 of the decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of arts. 5.17.3.3.1, 5.17.3.3.14 and 5.17.3.3.17. The version of art. 5.17.3.3.17 from 23 February 2017 only changed the name of the permit. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e9) required the stricter rules only from 1 June 2016, and from 1 June 2018 for the distances of art. 5.17.3.3.3 that bound the zone; art. 5.17.3.3.14 itself is not among the provisions deferred to 2018. Those dates have passed; whether this rule was stricter for a given store was not established. Earlier rules may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02

- inputSha256: `371c5741622d05d84c3e17da6cc55bd819410483c501c75c39106611aa3ccbd6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (cited), flemish-vlarem-ii-1995/p-ae2463e9880941c278caabf4 (cited), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (cited), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (context), flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-b95b1a92e573493492d2bc08 (context), flemish-vlarem-ii-1995/p-65acd787428e85290efed60b (cited), flemish-vlarem-ii-1995/p-80dd5837db061cfd140ad471 (context), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (cited), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-4ef0d29e748837a39c610a2c (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-508f6b4595fb33da7d04b83c (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-110d90c4f0db2bec88998a8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 §§ 1-3 and 5 (outdoor noise of new class 1 and 2 installations and of changes to existing ones, version from 4 October 2014): the specific outdoor noise is limited, depending on the original ambient LA95,1h, to that ambient level minus 5 dB(A) and the annex 4.5.4 guide values (ambient at or above the annex 2.2.1 guide value), to the ambient level and the annex 4.5.4 guide values minus 5 dB(A) (lower, in areas 1°, 4°, 6° or 7° of annex 2.2.1), or to the annex 4.5.4 guide values minus 5 dB(A) (lower, in areas 2°, 3°, 5°, 8°, 9° or 10°); for incidental, fluctuating, intermittent or impulsive noise the annex 4.5.5 guide values are applied to the annex 4.5.4 value minus 5 dB(A); under art. 4.5.1.1 § 2 not during actual building, demolition or road works and unless the decree sets other provisions for a category of installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT\nOverdag | ‘s Avonds | ‘s Nachts"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"4˚ Woongebieden | 45 | 40 | 35"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"10° Agrarische gebieden | 45 | 40 | 35"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbf8cc3216ae0602702e5d5b","versionStart":"2014-10-04","quote":"§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 van dit besluit aangegeven richtwaarde voor de verschillende gebieden verminderd met 5 dB(A)."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"BIJLAGE 2.2.1. (vanaf 2014-10-04)"},{"id":"e20","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"ART 20. (vanaf 2017-02-23)"},{"id":"e21","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-508f6b4595fb33da7d04b83c","versionStart":"2017-02-23","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a changed part of an existing class 1 or 2 installation.","evidenceIds":["e2","e7"]},"action":{"text":"Limits the specific noise the installation produces in the open air to the levels derived from the original ambient noise and the annex guide values.","evidenceIds":["e2","e4","e6","e14"]},"conditions":[{"text":"The outdoor limit depends on whether the original ambient LA95,1h is at or above the annex 2.2.1 guide value or lower, and on the area type of annex 2.2.1.","evidenceIds":["e1","e3","e5"]},{"text":"Where the outdoor noise of an installation is incidental, fluctuating, intermittent or impulsive, the annex 4.5.5 guide values are applied to the applicable value, which is the annex 4.5.4 guide value for the area minus 5 dB(A) (§ 5).","evidenceIds":["e14"]},{"text":"Art. 4.5.1.1 § 2 (version from 26 November 2022): section 4.5.3 applies unless the decree sets other provisions for certain categories of installations.","evidenceIds":["e15"]}],"exceptions":[{"text":"Art. 4.5.1.1 § 2: section 4.5.3 does not apply during the actual building, demolition or road works (eigenlijke bouw-, sloop- of wegenwerken).","evidenceIds":["e15"]}],"quantities":[{"text":"Ambient LA95,1h minus 5 dB(A); annex 4.5.4 guide values minus 5 dB(A).","evidenceIds":["e2","e4","e6"]},{"text":"Annex 2.2.1 outdoor values in dB(A) (day / evening / night), for example: rural areas and holiday-residence areas 40/35/30; residential areas 45/40/35; agricultural areas 45/40/35; industrial, service, public-facility areas and extraction areas during extraction 60/55/55; where an area falls under several rows the highest value applies.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Section 4.5.3 is headed ‘Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2’.","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.5.3.1 in its version from 4 October 2014 and art. 4.5.1.1 in its version from 26 November 2022 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read. Annex 2.2.1 is cited in its version from 4 October 2014.","Wording difference, recorded with both readings: art. 4.5.3.1 calls the annex 2.2.1 values 'richtwaarde(n)' (guide values), while annex 2.2.1 heads its table 'MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT' (environmental quality standards); the numbers are the same table either way. Only some rows of annex 2.2.1 are repeated here; the others (areas 2°, 3°, 6°-9°) are in the same passage.","The annex 4.5.4 and 4.5.5 guide values and the day, evening and night periods were not read for this record. The annex 4.5.4 guide values and the rules for existing installations are proposed in lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d and lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d. The indoor limit of § 4 is stated in lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36.","What counts as actual building, demolition or road works, and which categories of installations have other provisions elsewhere in the decree, was not researched; construction works on a site are not, as such, classified installations, and this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1e9b9015-0166-45d9-adf1-691ab5e839e0, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the outdoor limit of §§ 1-3 with § 5 and the chapter scope of art. 4.5.1.1 § 2. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e16","e17","e19","e20","e21"],"note":"Art. 4.5.3.1 is printed in its version from 4 October 2014. Art. 4.5.1.1 § 2 was replaced from 23 February 2017 (art. 20 of the decree of 10 February 2017) and from then applied section 4.5.3 with the same exclusion for actual building, demolition or road works. The version from 26 November 2022, quoted here, also names section 4.5.5, on which this record does not rely. Annex 2.2.1 is printed in its version from 4 October 2014. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-28388bba-2953-4dc7-b656-8c16251850da

- inputSha256: `2329cc86f6f34b8cf83193f180bd476cd67510007fe8459c59a62b5ee10e08a2`
- dependencyDigests: `{"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11": "f717160c6353956c064a1fdcbc673978b5b12e85c2fe14f28490191ef935200d"}`
- passages: procurement-execution-rules-2013/p-71a4e78024c2ddb7e704d21d (context), procurement-execution-rules-2013/p-c42aceffc9c7a63c965f8722 (cited), procurement-execution-rules-2013/p-b7728f4caaf9233b74c91698 (context), procurement-execution-rules-2013/p-79ed2856a266ed4661965719 (context), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (cited), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (context), procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context), procurement-execution-rules-2013/p-74f4dacf3cbe99cea51b5afe (cited), procurement-execution-rules-2013/p-2c637bd9a99e2b743ead9cc5 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28388bba-2953-4dc7-b656-8c16251850da","kind":"financial","title":"Royal decree of 14 January 2013, art. 154: delay fines in a public service contract are 0.1 percent per day of delay of the value of the late services, capped at 7.5 percent, and the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; fines whose total stays under EUR 75 per contract are not charged; separate parts or phases count as separate contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te be"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"actor":{"text":"Contracting authority of a public service contract, which charges fines to a service provider whose services are performed late.","evidenceIds":["e1"]},"action":{"text":"Charges fines for late performance at 0.1 percent per day of delay, up to seven and a half percent, of the value of all or part of the services performed with the same delay; the contract documents state the basis of calculation where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Where the performance period is an award criterion, the contract documents set the method of calculation of the fines for the services performed with the same delay and may raise the percentage to at most ten percent, in proportion to the relative importance of that criterion; if the contract documents do not state the method, the first paragraph applies.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Fines for late performance whose total amount does not reach EUR 75 per contract are not charged.","evidenceIds":["e6"]},{"text":"Where the contract consists of parts or phases, each with its own period and amount, each part is treated as a separate contract for the fines; where the documents give partial periods without making them binding, only the final period counts for the fines.","evidenceIds":["e7","e8"]},{"text":"Where the contract documents state that partial performance periods are binding, missing them is penalised by the special fines the contract documents provide for that purpose or, if there is no such provision, by fines calculated under the first paragraph of art. 154.","evidenceIds":["e9"]},{"text":"Refund of imposed delay fines (art. 50): the provider obtains a refund in whole or in part when it proves that the delay is wholly or partly due to the contracting authority or to the circumstances of art. 38/9 § 1 that arose before the contractual periods expired; and in part when the fines are out of proportion to the minor importance of the late services, which is deemed to be so where the value of the services not performed is below five percent of the total contract amount, provided the services performed can normally be used and the provider did everything to finish the late services as quickly as possible. A request for a refund must be made in writing, on pain of forfeiture, at the latest ninety days after payment of the invoice on which the fines were withheld (for service contracts).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"Fines run per day of delay.","evidenceIds":["e1"]}],"quantities":[{"text":"0.1 percent per day of delay, capped at 7.5 percent of the value of the late services; the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; no fines are charged where their total stays below EUR 75 per contract.","evidenceIds":["e1","e3","e6"]},{"text":"The value of the services is calculated on the original contract amount, taking account of the changes made but not of the price revisions referred to in art. 38/7 § 2, and of the reductions for lesser value under art. 71.","evidenceIds":["e5"]},{"text":"Value added tax is not taken into account in the calculation base of the delay fines referred to in art. 46 of the decree (art. 46/1, inserted by royal decree of 22 June 2017, in force 30 June 2017).","evidenceIds":["e10"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 154 only (delay fines)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10: reviewers (final reviews run-lr5-opus-b18d-a and -b) found the VAT exclusion, the art. 50 refund and the binding-partial-periods rule missing. Added from art. 46/1, art. 50 §§ 1 and 3, 2° and art. 154 sixth paragraph (quantity 3, exceptions 3 and 4). Art. 46/1 refers to the delay fines of art. 46; art. 154 sets the rate and base of the delay fines for service contracts and does not itself repeat the VAT exclusion, so its application to art. 154 fines is read from the common provisions and is not stated by art. 154. Art. 50 § 1, 1° adds statutory interest on refunded fines at the rate of art. 69 and § 2 applies the submission conditions of art. 38/15; neither is stated as a claim. Art. 46 (delay fines are due by the mere expiry of the period, without notice of default) is not stated here. The refund rules are also stated in lk-6218cd8e-aed6-48ef-94db-2efd92a59b11 (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb).","LR5 improvement 2026-12-16 (run-lr5-opus-w10-rt-imp): the DEPENDS_ON target lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb was split; the dependency now points at the art. 50 successor lk-6218cd8e-aed6-48ef-94db-2efd92a59b11. Graph retarget only; no claim changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor: art. 154 only (delay fines)."},{"type":"DEPENDS_ON","target":"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11","evidenceIds":["e11","e12","e13","e16"],"note":"Art. 50 refund of delay fines is stated in that record (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e18","e19","e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 154, Art. 46/1, Art. 50. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9

- inputSha256: `f29cf8ffa6ad7ca4e1794963b85ca7fe132264aa3784c0a6492394b5d6abb59c`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (context), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (cited), procurement-execution-rules-2013/p-dd7b29189fe7b1fd1a325b20 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78/1: in works contracts awarded by a contracting authority, subcontractors at any place in the chain must, in proportion to the part of the contract they perform, meet the legislation on the recognition of works contractors; for works contracts awarded by a public company the contract documents may impose this too; this does not affect the contractor's liability towards the authority under art. 12, § 1","actor":{"text":"Subcontractors at any place in the subcontracting chain of a works contract awarded by a contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"Meet the provisions of the legislation on the recognition of works contractors, in proportion to the part of the contract they perform. This does not affect the contractor's liability towards the contracting authority referred to in art. 12, § 1.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Works contracts awarded by a contracting authority.","evidenceIds":["e1"]}],"exceptions":[{"text":"Works contracts awarded by a public company: the duty applies only if the contract documents impose it.","evidenceIds":["e3"]}],"timing":[{"text":"Annotated as inserted by the royal decree of 22 June 2017, art. 39, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The recognition legislation itself (classes and categories of recognition) is not read here.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for art. 78/1 (recognition of subcontractors); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij de opdrachten voor werken geplaatst door een aanbestedende overheid"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"De onderhavige bepaling doet geen afbreuk aan in artikel 12"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 78/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6","e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 78/1. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `d383d66cd14e41024be72456b2f8ef203ef2adb38983462bc79ac27e94577004`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4cd7c04021223aecd74b5524 (context), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (cited), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (cited), employment-contracts-act-1978/p-08ecacc5661819c036aa87de (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e900bc22f5372b9d493768e1","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e8","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het arbitragebeding van bedienden;"}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (base amount, indexed). According to the federal employment service (FOD WASO; official information, not law) the higher amount is EUR 88,895 from 1 January 2026, and the amounts decide, among other things, whether an arbitration clause for white-collar employees is lawful. The last amount in the archived text of the Act itself is EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e7","e8"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 69, with article 13. The amount for 2026 comes from a news page of the FOD WASO, which does not say which amount belongs to which article; that EUR 88,895 is the indexed amount of EUR 32,200 follows from the size of the amounts. The Belgian Official Gazette notice of 13 November 2025 was not checked.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The proposition is linked to REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) because it concerns arbitration clauses in employment contracts of senior white-collar employees."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the wording with the base amount of EUR 32,200 in art. 69. The exception itself is older: the archived text also notes a change of art. 69 by a royal decree of 14 December 1984, but gives no start date for it. The indexed amounts have their own yearly start dates (see quantities). Art. 13 is older: the Act has been in force since 1 September 1978."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d25d48a-318e-47d3-a89c-49d79960ad74

- inputSha256: `bbb57ddec829d466ea4c4085871b6e17ec0caac9985324a83fb8ae42c9798444`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-f9ccf6a71aa8d888c875406b (context), procurement-execution-rules-2013/p-c1b6929cb1ba59b36bcc07eb (cited), procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (cited), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d25d48a-318e-47d3-a89c-49d79960ad74","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78, § 3/1 (public works): on the contracting authority's first request the contractor transmits the data on hourly wages where the authority cannot consult them directly","actor":{"text":"The contractor (opdrachtnemer) of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Transmit the data on hourly wages to the contracting authority on its first request.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the contracting authority cannot consult the hourly wage data directly.","evidenceIds":["e1"]},{"text":"Art. 78, § 6: the article applies to all contractors and all persons who provide personnel, including those whose seat or domicile is in another State, whatever the nationality and residence of the personnel.","evidenceIds":["e3"]}],"timing":[{"text":"On first request. § 3/1 is annotated as inserted by the royal decree of 22 June 2017, art. 38, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e1","e2"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for § 3/1 (hourly wage data on request); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-c1b6929cb1ba59b36bcc07eb","quote":"De opdrachtnemer maakt, op eerste verzoek van de aanbesteder, de gegevens omtrent de uurlonen over, wanneer deze niet rechtstreeks kunnen geraadpleegd worden door de aanbesteder."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-ce581678b0f3378542596c53","quote":"<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e1"],"note":"Atomic successor: art. 78, § 3/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e4","e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 78. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-421fba92-f5ea-49ee-aa04-2da78dd91da1

- inputSha256: `b13590dfe6619c4d34536e20155f39f1b5f02652cc545cebc912e85986670dd9`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (cited), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-421fba92-f5ea-49ee-aa04-2da78dd91da1","kind":"obligation","title":"Subcontractor data in fraud-sensitive sectors (royal decree of 14 January 2013, arts. 2, 25°, 5, 6 and 12/1): for a public contract within the decree's scope in a fraud-sensitive sector (and services performed on site under the authority's direct supervision) the contractor gives the authority, at the latest at the start of performance, the name, contact details and legal representatives of all subcontractors involved, whatever their share or position in the chain, as far as then known, and notifies without delay every change and new subcontractor throughout the contract; the decree does not apply to contracts estimated below EUR 30,000 unless the contract documents make its provisions applicable, art. 6, § 2 keeps art. 12/1 for the contract types art. 6, § 1 otherwise excludes, and the duty does not apply to contracts under the defence and security act; in other cases the authority may ask for the same data, and above the European thresholds the documents may require it in the form of the ESPD","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"fraudegevoelige sector"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"actor":{"text":"Contractors performing public contracts in a fraud-sensitive sector.","evidenceIds":["e1","e6"]},"action":{"text":"Provide subcontractor identification data at the start of performance and notify every change or new subcontractor without delay.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to contracts in a fraud-sensitive sector as defined in art. 2, 25°: every works contract, and services contracts for activities under art. 35/1 of the Wage Protection Act of 12 April 1965 that fall under the joint liability for wage debts; and to on-site services under the authority's direct supervision.","evidenceIds":["e1","e2","e6","e7","e8"]},{"text":"Scope (arts. 5 and 6, as replaced by the royal decree of 22 June 2017, in force 30 June 2017 according to the consolidation note): without prejudice to art. 6, § 5, the decree, and so art. 12/1, does not apply to contracts whose estimated amount does not reach EUR 30,000; under art. 6, § 5 the contract documents may make provisions that are not mandatorily applicable apply to a given contract. Art. 6, § 2, second paragraph keeps art. 12/1 applicable to the contracts that art. 6, § 1, 1° to 8° otherwise excludes whatever their amount. How the EUR 30,000 rule combines with art. 6, § 2 for those contracts is not stated in the text read.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Related permissions of other actors, not exceptions to the contractor's duty: in other cases than those of the first paragraph the contracting authority may ask the contractor for the same data (third paragraph); above the European thresholds the contract documents may require the data in the form of the ESPD (fourth paragraph).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The duty of the first paragraph and the ESPD option of the fourth paragraph do not apply to contracts under the defence and security act.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest at the start of performance; changes without delay for the whole contract.","evidenceIds":["e1","e3"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-49626168acd18c7d4c043347, p-4189327186275384cdffaeff (art. 2, 25°, neighbouring definition outside the assigned list).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 2, 25° defines a contract in a fraud-sensitive sector as (a) a works contract or (b) a services contract for the activities of art. 35/1 of the Wage Protection Act under the joint liability for wage debts. Every public works contract within the decree's scope (arts. 5 and 6) is therefore covered; which service activities fall under (b) was not checked here. Art. 9 § 1, 2° lists art. 12/1 among the provisions the contract documents may not derogate from.","For Flie: Flie could export the list of subcontracting companies recorded for a site as an office aid; it must not present that list as complete or as a filing.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the decree's own scope rule was missing. A condition now quotes art. 5, second paragraph (no application to contracts estimated below EUR 30,000, without prejudice to art. 6, § 5) and art. 6, §§ 2 and 5 (art. 12/1 kept for the contracts of art. 6, § 1; contract documents may make provisions applicable), and the limitation 'every public works contract is covered' is narrowed to contracts within the decree's scope. The authority's request power and the ESPD option moved from exceptions to a condition marked as permissions of other actors, and the title names the defence and security exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15","e16","e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12/1, Art. 2, Art. 5, Art. 6. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21

- inputSha256: `0bca76a224244ceca764cb362f9a301fa917bf7f75b452a5a55765e6c2478a30`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-99a72111c44daa4a54ba7bd8 (cited), procurement-execution-rules-2013/p-2ea08666f7360bded75ee32b (cited), procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-225c89d741b8e0b6d291bb9c (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21","kind":"obligation","title":"Royal decree of 14 January 2013, art. 42: products for a public contract may as a rule not be used before the leading official or delegate approves them; the contracting authority notifies approval or refusal within thirty days (sixty for laboratory tests) from receipt of the request, or a shorter term set by the contract documents, and an overrun by the authority extends the performance period by law without damages; previously approved products may still be rejected and the contractor replaces them immediately if defects appear before final acceptance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij v"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"dertig dagen;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55,"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"actor":{"text":"Contractor (opdrachtnemer) supplying products for a public contract, and the contracting authority (aanbesteder) inspecting them through the leading official or delegate.","evidenceIds":["e1","e2","e6"]},"action":{"text":"The contractor does not use products before approval, except where the rule allows otherwise, and immediately replaces previously approved products that a new examination shows to have defects or damage before final acceptance; the authority examines the products on the contractor's request and notifies approval or refusal within the set term.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"If the authority finds the product offered is not ready for inspection, the contractor's request counts as not made and must be renewed once the product is ready.","evidenceIds":["e13"]},{"text":"Products destroyed by the inspection are replaced by the contractor at its own cost.","evidenceIds":["e12"]}],"exceptions":[{"text":"The contract documents may set shorter approval terms.","evidenceIds":["e9"]},{"text":"For inspection outside Belgian territory the term is extended by the days needed for the inspectors' outward and return journey.","evidenceIds":["e11"]},{"text":"Under art. 41, second paragraph (since 30 June 2017), the contracting authority may waive the inspection in whole or in part where the contractor shows that the products were checked during their production by a conformity assessment body in accordance with art. 55 § 1 of the Act and the contract documents.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Approval or refusal is notified within thirty days, or sixty days where the inspection takes place in a laboratory, from the day the request is received.","evidenceIds":["e6","e7","e8"]},{"text":"If the authority overruns these terms, the performance period is extended accordingly by law, without any right to damages.","evidenceIds":["e10"]}],"quantities":[{"text":"Thirty days; sixty days for laboratory tests.","evidenceIds":["e7","e8"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 42 only (prior inspection of products), now including the contractor's immediate replacement duty of § 2.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The phrase 'in regel' (as a rule) is not given exceptions in art. 42 itself; art. 41, second paragraph, allows the authority to waive inspection (see exceptions); the replacement of defective products is without prejudice to arts. 64, 65 and 92, which were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): added the art. 41, second paragraph waiver of inspection (inserted by the royal decree of 22 June 2017, art. 22, in force 30 June 2017) as an exception, raised by both reviews."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e3","e7","e8"],"note":"Atomic successor: art. 42 only (prior inspection and approval of products)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e16","e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 42, Art. 41. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5cd85a72-6485-43b9-8cb6-f289c363fc46

- inputSha256: `758e22babc2042bac0f091d5ee23d9ea3c58a5b606c219a5d77b8367cfa1bc24`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-fe3a368e6f1b061079d04b62 (context), procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (cited), procurement-execution-rules-2013/p-4477ef7fd71466da1de0d397 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cd85a72-6485-43b9-8cb6-f289c363fc46","kind":"obligation","title":"Royal decree of 14 January 2013, art. 17: subject to the statutory set-off rules, each public contract is performed separately from every other contract with the same contractor; difficulties on one contract never allow the contractor to change or delay another, and the contracting authority may not invoke them to suspend payments due under another contract; each lot is a separate contract for performance unless the contract documents provide otherwise","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"actor":{"text":"Contractor (opdrachtnemer) and contracting authority (aanbesteder) of public contracts within the decree's scope.","evidenceIds":["e2","e3"]},"action":{"text":"Performance of a given contract is independent of every other contract concluded with the same contractor: difficulties on one contract in no case allow the contractor to change or postpone performance of another contract, and the contracting authority equally may not invoke such difficulties to suspend payments due under another contract.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Where a contract has several lots, each lot is treated as a separate contract for performance, unless the contract documents provide otherwise.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to any application of the statutory set-off rules (wettelijke compensatieregels).","evidenceIds":["e1"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 17 only (separate performance of contracts and lots), now including the set-off reservation and the authority's reciprocal bar on suspending payments.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Which set-off rules apply and when are outside this article and were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 17 only (separate contracts and lots)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e5","e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac

- inputSha256: `424b574ecf035829918eeac9f8bb820d300745caafbd81dbc1ed7c6dac4fc92a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-2891c03bb3f592263ca93097 (cited), flemish-vlarem-ii-1995/p-753a0f5c3cc660c4dd19e5b3 (cited), flemish-vlarem-ii-1995/p-ba93d4597bab6d768083e3e6 (context), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (cited), flemish-vlarem-ii-1995/p-4ec796e74e46ce39361fe3e8 (context), flemish-vlarem-ii-1995/p-bd7bdf29d1cde1758af8fe6b (cited), flemish-vlarem-ii-1995/p-4ee5bea83819e35782dc601c (cited), flemish-vlarem-ii-1995/p-3fb8fc3fac2e6b16d7f650af (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-8fedee67080b277e8e2714c6 (context), flemish-vlarem-ii-1995/p-4678ae5852dbb869977742f2 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c45ae4374721a8924be7fe4a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f815137d2214d3958c36dae6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bf051aaaaa3a5d276107be48 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d231159b672c06a6c6ab57cd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1d140083a3bf72959ba7b67e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-09f1dd56d00f3a4009276669 (context), flemish-permit-government-decree-2015/p-507b1da4e4fc1d9e5c39fd1f (context), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (cited), flemish-permit-government-decree-2015/p-5a7940466f58594169c549cc (context), flemish-permit-government-decree-2015/p-4c98356f99a2da63cb233fcc (context), flemish-permit-government-decree-2015/p-77474c0f6836562cba0875e5 (cited), flemish-permit-government-decree-2015/p-6ed65f47c9222171d32afcdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.14 § 1, first subparagraph (version from 1 June 2015), stores of dangerous gases in fixed tanks (rubric 17.1.2.2) holding group 1 or group 2 gases: within the zone bounded by the distances of art. 5.17.3.3.3 it is forbidden to smoke, to enter with burning objects or electronic devices containing ignition sources, to make fire, to use open-flame vaporisers, or to leave wood, shavings or other easily combustible material, dried grass and brush included","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753a0f5c3cc660c4dd19e5b3","versionStart":"2015-06-01","quote":"§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ee5bea83819e35782dc601c","versionStart":"2015-06-01","quote":"binnen de veiligheidszones, begrensd door de afstandsregels tot lokalen zonder open vuurverbod, vermeld in artikel 5.17.3.3.3, betreffende gassen andere dan vloeibaar gemaakte handelspropaan, -butaan of mengsels daarvan in vaste ongekoelde houders, en in artikel 3 van het hogervermelde koninklijk besluit van 21 oktober 1968"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.3. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2891c03bb3f592263ca93097","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.14. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bd7bdf29d1cde1758af8fe6b","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.10. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f815137d2214d3958c36dae6","quote":"§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen."},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1d140083a3bf72959ba7b67e","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e17","sourceId":"flemish-permit-government-decree-2015","passageId":"p-0dcc826691a7cf1bbfb13c9e","versionId":"1284031","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e18","sourceId":"flemish-permit-government-decree-2015","passageId":"p-77474c0f6836562cba0875e5","versionId":"1284036","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"Anyone in the zone; the bans are worded impersonally ('is het verboden') and name no addressee.","evidenceIds":["e4"]},"action":{"text":"Does not smoke, enter with burning objects or electronic devices containing ignition sources, make fire, use open-flame vaporisers or leave wood, shavings or other easily combustible material, dried grass and brush included, within the zone.","evidenceIds":["e4"]},"conditions":[{"text":"The store of dangerous gases in fixed tanks is classified under rubric 17.1.2.2; the subsection applies without prejudice to the royal decree of 21 October 1968 on liquefied commercial propane and butane stores. Stores existing on 1 May 1999 are outside the subsection except as art. 5.17.3.3.17 provides, and that article keeps arts. 5.17.3.3.13 to 5.17.3.3.15 applicable to them.","evidenceIds":["e1","e2","e3"]},{"text":"Applies to stores of gases of group 1 or group 2, within the zone bounded by the distances of art. 5.17.3.3.3; for liquefied commercial propane and butane that article sets no distances and the electrical safety zones refer to art. 3 of the royal decree of 21 October 1968.","evidenceIds":["e4","e6","e7"]}],"limitations":["LR5 improvement 2026-12-15: split from lk-a63b3653-cb2f-4e85-bcc5-c66b33cdef5e, which a blind Opus final review (run-lr5-opus-w6-4a7d2-fin-b, package lp-736e249a788275ade0eead15) found to join two rules of art. 5.17.3.3.14 § 1 with different actors: the impersonal zone bans of the first subparagraph and the signage of the smoking and open-fire bans with regulatory pictograms in the second subparagraph. Quotations re-checked against the archived text.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.3.13 to 5.17.3.3.15 in their versions from 1 June 2015, art. 5.17.3.3.1 in its version from 4 October 2014 and art. 5.17.3.3.17 in its version from 23 February 2017 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: subsection 5.17.3.3 applies to stores of dangerous gases in fixed tanks classified under rubric 17.1.2.2 (art. 5.17.3.3.1 § 1); the rubric (annex 1, p-eebc543041c06a7aaa448dce) excludes stores of pressure vessels that are part of compressors and buffer vessels, and its classes were not restated here. The subsection does not apply to stores existing on 1 May 1999 except as art. 5.17.3.3.17 provides (§ 2); art. 5.17.3.3.17 names arts. 5.17.3.3.13, 5.17.3.3.14 and 5.17.3.3.15 among the provisions such existing stores must meet, so the existing-store rule is not an exemption from them. The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The environmental permit may set other or additional conditions.","The zone is bounded by the distances of art. 5.17.3.3.3, which sets distances only for gases other than liquefied commercial propane and butane in fixed unrefrigerated tanks (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002); for LPG, art. 5.17.3.3.10 § 1, 1° points to art. 3 of the royal decree of 21 October 1968 (lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081), whose force in Flanders is disputed (Justel records its repeal for the Flemish Community from 1 January 1993; Council of State judgment no. 52.260 of 16 March 1995 annulled the repealing VLAREM II decree of 7 January 1992, and its publication is not shown). Reading A: the 1968 decree and its zone apply; reading B: they do not, or not fully. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the size of the zone for LPG is unknown here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The signage of the smoking and open-fire bans with regulatory pictograms (§ 1, second subparagraph) is a separate record (lk-c71244b4-84f3-418c-a0e9-118b689d62fa).","Whether 'electronic devices containing ignition sources' includes ordinary mobile phones was not determined.","Relevance: where a contractor operates a fixed gas tank (for example propane) at a depot or site, and for its workers near a customer's tank. For Flie: an office-entered safety note on a site or address with a tank, shown with the work order, is advice only and never blocks check-in.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a63b3653-cb2f-4e85-bcc5-c66b33cdef5e","evidenceIds":["e4"],"note":"Atomic successor: art. 5.17.3.3.14 § 1, first subparagraph (zone bans)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"],"note":"Art. 265 of the decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of arts. 5.17.3.3.1, 5.17.3.3.14 and 5.17.3.3.17 and the parts of arts. 5.17.3.3.3 and 5.17.3.3.10 used here. The versions of arts. 5.17.3.3.3 and 5.17.3.3.17 from 23 February 2017 only changed the name of the permit. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only later: the distances of art. 5.17.3.3.3, which bound the zone, from 1 June 2018 and the rest from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. Earlier rules may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b

- inputSha256: `b73843fecfd526b4f4e71fcec257ab9bfd1f337d49edf784b2a2d0f80ce226b6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2ff500f71fd29374388142db (context), flemish-vlarem-ii-1995/p-34c43b57ae46c4c0caa471a7 (cited), flemish-vlarem-ii-1995/p-e8d0cdb7ae3a028883335b40 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (cited), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (context), flemish-vlarem-ii-1995/p-86de77c570fa47688dc2326d (context), flemish-vlarem-ii-1995/p-58ad85b3ac3610b519ef8cfa (cited), flemish-vlarem-ii-1995/p-730eea7dc5bed550167596f4 (context), flemish-vlarem-ii-1995/p-23cc1964ce7ca265c4f43d87 (cited), flemish-vlarem-ii-1995/p-be96e555d611d86abacb6723 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-ba62371d28f362b42bdc4d58 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d01a909bb3d0d15b0cda6cb9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-1cb3c5d0cd053e7b65ec7c94 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-85f6517688a5a531b5306ddc (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-09fd58a5802b03bb7786899f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-e6ea065d3c39bed7fb75eb40 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8cee1edb789f876b9c1a1b87 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8fcb5461c60195d54e4513d3 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-027b04894b0dd4a6daf91966 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-544ffc15394df425c773ef1d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-5eff89dbc8ef7b062ace512d (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-f16f9355b0aa94e23ea98289 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b","kind":"obligation","title":"VLAREM II arts. 5.17.4.2.2 § 2 and 5.17.4.3.5 § 2 (stores of dangerous liquids, rubric 17, versions from 1 January 2025): near the filling opening and the manhole of an underground tank, and near the filling opening and in a clearly visible place on an above-ground fixed tank, the tank number, the name or code of the stored liquid, the hazard pictograms and the water capacity are marked clearly legibly; not for group 2 stores intended exclusively for heating buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34c43b57ae46c4c0caa471a7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ec21e11a4ba8fa5d05b60e3","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDe aanduidingen moeten duidelijk leesbaar zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ec21e11a4ba8fa5d05b60e3","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58ad85b3ac3610b519ef8cfa","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.5. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23cc1964ce7ca265c4f43d87","versionStart":"2025-01-01","quote":"§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23cc1964ce7ca265c4f43d87","versionStart":"2025-01-01","quote":"Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34c43b57ae46c4c0caa471a7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.2. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58ad85b3ac3610b519ef8cfa","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.5. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d01a909bb3d0d15b0cda6cb9","quote":"§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDe aanduidingen moeten duidelijk leesbaar zijn.\nDeze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-09fd58a5802b03bb7786899f","quote":"§2. Nabij de vulopening en op een goed zichtbare plaats op de vaste houder worden de volgende aanduidingen duidelijk leesbaar aangebracht :\n1° het nummer van de houder;\n2° de naam of de codenummers of -letters van de opgeslagen vloeistof;\n3° de gevarenpictogrammen;\n4° het waterinhoudsvermogen van de houder.\nDeze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen."},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-8fcb5461c60195d54e4513d3","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e13","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-5eff89dbc8ef7b062ace512d","versionStart":"2025-01-01","quote":"In artikel 5.17.4.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."}],"actor":{"text":"Operator of a classified store of dangerous liquids with underground or above-ground fixed tanks.","evidenceIds":["e2","e5"]},"action":{"text":"Marks each tank clearly legibly with its number, the name or code of the stored liquid, the hazard pictograms and its water capacity.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Underground tanks: near the filling opening and near the manhole.","evidenceIds":["e2"]},{"text":"Above-ground fixed tanks: near the filling opening and in a clearly visible place on the tank.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not applicable to stores of group 2 dangerous liquids intended exclusively for heating buildings.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.2 and 5.17.4.3.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","Paragraph 1 of both articles (identification plate under annex 5.17.2, p-e8d0cdb7ae3a028883335b40 and p-730eea7dc5bed550167596f4) was read as context and not quoted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"],"note":"§ 2 of arts. 5.17.4.2.2 and 5.17.4.3.5 applies in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 271) replaced section 5.17.4. The versions from 1 January 2025 only replaced § 1 (decree of 6 September 2024, arts. 32 and 46). Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). Arts. 5.17.4.2.12 § 1 and 5.17.4.3.20 § 1 exempt tanks first classified from 1 June 2015 from the construction and installation rules, and arts. 5.17.4.2.11 § 3 and 5.17.4.3.19 § 3 do the same for existing tanks (in general tanks permitted, in use or notified around 1991 to 1993). Whether these exemptions include the markings is not stated in the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9408cb62-ece6-4817-b360-74149f2fa0da

- inputSha256: `5edaf54dec5dcad38086affc951f9d4b86ead9f3304fd610a58f4254abb15f76`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context), fps-employment-posting-sheet-pc124-en/p-453e541c5ea228bed0a9d6d6 (cited), fps-employment-posting-sheet-pc124-en/p-583fee2be53e569af42e5c0c (cited), fps-employment-posting-sheet-pc124-en/p-f83f5e647cffb7f5041aec3d (cited), fps-employment-posting-sheet-pc124-en/p-dfd9a2b9f2ed8378dd703d34 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (context), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (cited), fps-employment-posting-sheet-pc124-en/p-fa00ea582478f59b5bb5fa7b (cited), pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (cited), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), fps-employment-posting-sheet-pc124-en/p-d73ecbc01be3663b81e7fd2f (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9408cb62-ece6-4817-b360-74149f2fa0da","kind":"definition","title":"PC 124 working-time organisation CLA (78810): applies to full-time manual workers; normal week of 40 hours over Monday to Friday with compulsory rest on Saturday and Sunday, subject to the derogations of arts. 53 (six-day spread), 53bis (students on Saturday) and 54 (Saturday work in building-materials trade) and to Saturday work of up to 96 hours a year under royal decree no. 213 art. 7 § 2","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-453e541c5ea228bed0a9d6d6","quote":"Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f83f5e647cffb7f5041aec3d","quote":"Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-583fee2be53e569af42e5c0c","quote":"Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"travail est fixée à 40 heures et est répartie sur les"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"obligatoire le samedi et le dimanche."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fae96c201b46df57eaa899fc","quote":"applicables, l'employeur peut adapter le temps de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"1965 sur le règlement de travail."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"délai d'avertissement est d'au moins 24 heures à"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"l'article 8 peut s'effectuer sur les six jours de la"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux subissant l'influence des marées;"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux qui, en raison de leur nature"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"spécialisées chargées de procéder à l'entretien"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"A défaut d'une délégation syndicale, la répartition"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"\"Article 53bis. Par dérogation à l'article 4, 2° de la"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"étudiants le samedi. Cette occupation s'effectue"},{"id":"e18","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"d'en informer par écrit le Président de la"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Article 54. Avec l'accord de l'ouvrier et moyennant"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"du samedi pour l'ouvrier au service de la clientèle ce"},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"jour dans les entreprises de négoce de matériaux de"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"compensatoire d'une durée équivalente aux heures"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"le courant de la semaine suivante soit, par tranches"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"aussi être dérogé au repos obligatoire du samedi"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"l'exception de la livraison de béton prêt à"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa00ea582478f59b5bb5fa7b","quote":"Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining"},{"id":"e28","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2"},{"id":"e29","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider."},{"id":"e30","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De gevallen waarin op zaterdag kan gewerkt worden, zijn :"},{"id":"e31","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;"},{"id":"e32","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;"},{"id":"e33","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die om technische redenen niet combineerbaar zijn met andere activiteiten."},{"id":"e34","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging."},{"id":"e35","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag"},{"id":"e36","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever."},{"id":"e37","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel op zaterdag en"},{"id":"e38","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"de la clientèle le samedi et qui sont occupés dans"},{"id":"e39","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"effectivement le samedi, doivent recevoir au"},{"id":"e40","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e43","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e44","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"}],"actor":{"text":"Employers of full-time PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"The working-time organisation CLA applies to full-time manual workers; the normal working week is 40 hours spread over the first five days of the week with compulsory rest on Saturday and Sunday.","evidenceIds":["e1","e2","e4","e5","e6"]},"exceptions":[{"text":"Art. 53: the 40-hour week may be spread over the six days of the week by agreement between the employer and the union delegation (without a union delegation, between the employer and the worker) for work influenced by the tides, work that by its nature is subject to interruptions of varying duration, and work by specialised teams maintaining and repairing company equipment.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Art. 53bis (inserted by CLA 123050 and replaced by CLA 181723 from 1 July 2023): by derogation from art. 4, 2° of the Act of 6 April 1960, students may be employed on Saturday under the rules on student employment; a separate CLA (11 September 2014) sets the procedure, including written notice to the chairman of Joint Committee 124.","evidenceIds":["e16","e17","e18"]},{"text":"Art. 54 (as replaced by CLA 96322 from 1 October 2009 and supplemented by CLA 181723): with the worker's agreement and the Joint Committee's authorisation, compulsory Saturday rest may be derogated from for a worker serving customers that day in a building-materials trading firm; the worker gets compensatory rest of equal duration, on a fixed day in the following week or in full days of 8 hours on a Monday. By specific authorisation the same applies to Saturday delivery of building materials (not ready-mixed concrete); workers who serve customers on Saturday and are employed in firms that actually deliver on Saturday get at least the category II wage.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e37","e38","e39"]},{"text":"Art. 6-7: in compliance with the applicable procedures the employer may adapt production time, working time and schedules to fluctuations in activity; schedule changes are made under the Act of 8 April 1965 on work rules, with a notice period stated in the work rules of at least 24 hours save exceptional situations.","evidenceIds":["e3","e7","e8","e9"]},{"text":"Royal decree no. 213 of 26 September 1983, art. 7 § 2 (legislation outside this CLA): by derogation from the Saturday-work ban of art. 4, 2° of the Act of 6 April 1960, work may be done on Saturday in PC 124 firms for 96 hours per calendar year per manual worker, only for work that cannot be done at any other time, work where simultaneous construction and other activities at the same place create a risk to the safety or health of workers or third parties, and work that for technical reasons cannot be combined with other activities. It needs the agreement of the majority of the union delegation (without a delegation, a protocol of accession), carries a 50% wage supplement per Saturday hour, and is always voluntary, recorded in a written agreement signed by worker and employer at the latest when the work starts. The full rule, including compensatory rest and the accession procedure, is recorded in lk-de12268b-a577-454e-9707-0dfe146fd270.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36"]}],"limitations":["Research package rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-583fee2be53e569af42e5c0c, p-f83f5e647cffb7f5041aec3d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","The 38-hour annual average (via rest days) is covered by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246 (batch P1-035, FR); the EN statement in p-7a8c3d24f71275b4942f1c09 says the same and is not repeated. EN p-f83f5e647cffb7f5041aec3d and p-583fee2be53e569af42e5c0c are context.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time) is now cited for arts. 5, 6, 7 and 8, with the derogations of arts. 53, 53bis and 54 from the deposited amending CLAs of 8 October 2009 (96322, pc124-cao-2009-10-08-working-time-amendment) and 26 June 2023 (181723, pc124-cao-2023-06-26-working-time-organisation) and the student CLA of 11 September 2014 (123592, pc124-cao-2014-09-11-student-saturday-work). Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the Saturday-rest statement without these derogations would flag lawful work. The art. 6 permission, formerly listed as a condition, is now recorded with art. 7 as an adjustment the CLA allows. The other regimes of the same CLA change the daily or weekly hours, not the Saturday rest: 9 hours a day under royal decree no. 213 art. 7 (art. 9), the sectoral flexible week (arts. 13-28, lk-b18f1288-1abf-4994-9411-b8616a268719, lk-dc71afc9-dcf8-4124-b83e-682be982db41), the 10-hour day (arts. 29-35, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12). Art. 54 and art. 53bis are also recorded in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and lk-fa755712-94ea-4aa6-a70c-e3400a200bcf. The royal decree of 24 September 2006 declaring CLA 78810 generally binding was not read.","LR5 improvement 2026-12-11 (second, package lp-59074c0295acc0f843683f16): added the Saturday-work derogation of royal decree no. 213 art. 7 § 2 (archived Justel consolidated text, royal-decree-213-1983 p-20dca576856104e5d0c74265; 96 hours per the Justel note of the Act of 23 April 2015 art. 18, in force 27 April 2015) as an exception, and corrected art. 54: the category II wage is for workers who serve customers on Saturday in firms that actually deliver on Saturday, not for all workers of those firms. The earlier limitation that the other regimes change only daily or weekly hours holds for the CLA's own chapters (art. 9 implements art. 7 of the decree for the 9-hour day) but not for art. 7 § 2 of the decree, which permits Saturday work directly. No graph edge is added here: the exception record lk-de12268b-a577-454e-9707-0dfe146fd270 would carry an EXCEPTION_TO edge to this record, and that record is outside this package."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e40","e41","e42","e43","e44"],"note":"Start of the latest wording quoted here: art. 53bis as replaced and the addition to art. 54, both by the CLA of 26 June 2023. Other parts started earlier: the CLA of 22 December 2005, with the basic hours rules, on 1 January 2006; the replaced art. 54 on 1 October 2009; the student procedure on 1 September 2014; and the 96 Saturday hours of royal decree no. 213 on 27 April 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d

- inputSha256: `92ec7665f5efa994f198888f441a311064718343e5cdf667725ef8aa09d399bc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-400a0cb66fe00d45f17edb6b (context), fire-safety-royal-decree-1994/p-240617aadb0ccaaf0330855a (cited), fire-safety-royal-decree-1994/p-f781f2c1255fa7c660f0cb12 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d","kind":"obligation","title":"Scope of the basic fire standards: new buildings and extensions","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-240617aadb0ccaaf0330855a","quote":"Koninklijk Besluit van 04-04-2003 gepubliceerd op 05-05-2003"}],"actor":{"text":"No duty-holder is named; article 1 sets the material scope of the annexes (buildings to be constructed and extensions of existing buildings).","evidenceIds":["e1","e2"]},"action":{"text":"The technical specifications in the annexes apply to buildings to be constructed and to extensions of existing buildings, limited to the extension.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The basic standards do not apply to existing buildings: high and medium-high buildings whose building application was submitted before 26 May 1995, and low buildings whose building application was submitted before 1 January 1998. An extension of such a building is covered for the extension part.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216): the exception now states the two application-date cut-offs that art. 1 gives for existing buildings, and the actor says that the article names no duty-holder and sets the material scope. Which annex version applies to a project depends on its building application date: the annexes were replaced or amended by royal decrees of 2003, 2009, 2012, 2016 (in force 1 April 2017) and 20 May 2022 (in force 1 July 2022), whose own transitional rules are not archived; annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 is not reproduced. Annex 6 (industrial buildings) has its own scope for applications from 15 August 2009 with exclusions in its point 1.2.2. Art. 2 applies the specifications to all buildings defined in the annexes regardless of use and presumes compliance where a building meets the matching specifications for a later application of the same category. Regional rules may add requirements.","Unreviewed research; no effective period or final applicability decision asserted.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The exact start of this wording is not proven by the archive. The archived Justel note at art. 1 gives 4 April 2003, but that is the date on which the amending royal decree was signed; the decree was published only on 5 May 2003 (evidence e6 and e7). Its own entry-into-force clause is not archived, so the real start is probably some weeks after 4 April 2003. An earlier wording may have applied before. The wording is the current one in the archived text; only its first day is uncertain.","evidenceIds":["e6","e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f0bab40c-1cd2-46bd-b96a-27de47702343

- inputSha256: `216bb8edfa705e2cf8de3c6626d1d8dc24ff009bc5c77b21fcd04ddfa92347a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (cited), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-65be8da58539d925c087afa5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2cd168a9ad67dfcab2a86e66 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-050a842087e43cbb06d6452f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f280fb4d0c2a0a490092ba05 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-76a189a7ea55a8a707e66af4 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-4ef94ef389cc89b567207e52 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-2e584c8f6807a73fc5e47f1c (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-031d37c4d7eed075efe82da0 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b0062133dd32db440003ca3b (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5fb256ca445ec7079d9cddf6 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-32d4b3698e44e1d2a2bdca65 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-17076f72a32c46f146b4c94e (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0bab40c-1cd2-46bd-b96a-27de47702343","kind":"obligation","title":"VLAREM II art. 5.6.1.2.4 § 5, first subparagraph (version from 1 January 2025), stores of flammable liquids classified under rubric 6.4: underground tanks buried directly in the ground are covered with a layer of earth, sand or other suitable inert material at least 50 cm thick","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f8e12cc0872ee0ce846c621","versionStart":"2025-01-01","quote":"§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2cd168a9ad67dfcab2a86e66","quote":"§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-76a189a7ea55a8a707e66af4","quote":"Art. 5.6.1.2.4. §1. De opslag in rechtstreeks in de grond ingegraven houders is alleen toegelaten in:"},{"id":"e15","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-031d37c4d7eed075efe82da0","versionStart":"2025-01-01","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e16","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-32d4b3698e44e1d2a2bdca65","versionStart":"2019-10-01","quote":"In artikel 5.6.1.2.11, § 6, en in artikel 5.6.1.3.17, § 5, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"afstandsregels\" vervangen door het woord \"scheidingsafstanden\"."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 with tanks buried directly in the ground (the paragraph is worded passively).","evidenceIds":["e3","e4"]},"action":{"text":"Covers the directly buried tanks with a layer of earth, sand or other suitable inert material at least 50 cm thick.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 6.4 (section 5.6.1 scope).","evidenceIds":["e4"]},{"text":"The tanks are buried directly in the ground (art. 5.6.1.2.4); tanks placed in a pit fall under art. 5.6.1.2.5, which has no such cover rule.","evidenceIds":["e1","e2","e3"]},{"text":"A tank replacing an existing tank meets all requirements of the decree except the separation distances.","evidenceIds":["e8"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11 § 1) are exempt from the distance and prohibition rules and from the section's rules on the construction and installation method of the tanks; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e6"]},{"text":"Underground tanks first classified under rubric 6.4 from 1 June 2015 are likewise exempt from the distance and prohibition rules, separation distances and construction and installation rules; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e7"]},{"text":"Short-term storage linked to transport, including loading and unloading and transfer between modes in ports, on quays or in rail yards, is not subject to the decree, unless the store is meant for regular short-term storage there.","evidenceIds":["e5"]},{"text":"Joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at the residential function of a building mainly used as a dwelling is not classified under rubric 6.4, 1°.","evidenceIds":["e9"]}],"quantities":[{"text":"Cover at least 50 cm thick.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-aec4f73e-f35d-4156-94b4-cc11f86743fa, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the rubric 6.4 cover duty for directly buried tanks. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.6.1.2.4, 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 in their versions from 1 January 2025 and art. 5.6.1.1.1 in its version from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Rubric 6.4 is cited from the annex 1 part for rubrics 4 to 7 in its version from 3 November 2026.","Relevant to groundworks and paving around a classified buried tank; the text does not say who designs the protective floor or what 'sufficient strength' means. Which regime applies to a given depot tank (rubric 6.4 or rubric 17) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified. The environmental permit may set other or additional conditions.","For private heating-fuel tanks outside classified installations, VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025) sets a separate rule: the top of the tank lies at least 0.50 m below ground level and loads above it are to be avoided or carried by a sufficiently strong cover; not stated here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aec4f73e-f35d-4156-94b4-cc11f86743fa","evidenceIds":["e3"],"note":"Atomic successor: art. 5.6.1.2.4 § 5, first subparagraph (50 cm cover, rubric 6.4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e10","e11","e12","e13","e14","e15","e16","e17"],"note":"Art. 158 of the decree of 16 May 2014 inserted chapter 5.6 from 1 June 2015 and already contains the quoted § 5 word for word; it applied from then to tanks buried directly in the ground. The version from 1 January 2025 changed only §§ 1 and 2. Art. 5.6.1.2.11 § 6 (tanks that replace existing tanks) said \"afstandsregels\" instead of \"scheidingsafstanden\" until 1 October 2019. The quoted wording of rubric 6.4, 1° was already in the decree of 16 May 2014, and the change of rubric 6.4 on 3 November 2026 concerned only point 3°. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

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

### flemish-vlarem-ii-1995 p-6dcc8da2eb557b61ef05032b (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-4c4111dd0b48a358102b8586 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.6. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-54a5bd2554a78bdd0e7f0b1c (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§ 2. De lokalen worden alleen verwarmd door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen. In de lokalen geldt een rookverbod en worden geen werken verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat daarvoor de nodige voorzorgsmaatregelen zijn getroffen. Het rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen in de lokalen aangeplakt.
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9eaa6417147cdff8f336ea07 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
Het lekdetectiesysteem beantwoordt aan bijlage 5.17.3.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1fd32894eb36b151289094b8 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fd14e126b5b4dc90e1e4c924 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1f6cab54b9d3276c5de7db07 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Enkel de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-55384e9302af0fade33f4296 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-94685b02084e8f0c26e0d414 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9605224d7d94ec365bbf7bcb (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6075b4814e3c1b62ed9676ad (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
Art. 5.6.1.2.6. §1. De controle op de bouw gebeurt overeenkomstig bijlage 5.17.2.
De controle van afzonderlijk gebouwde houders wordt uitgevoerd door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige.
De controle van in serie gebouwde houders mag beperkt worden tot één prototype. De prototypekeuring wordt uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen waarvan de erkenning toelaat prototypekeuringen uit te voeren.
Het verslag van deze keuring vermeldt de uitgevoerde controles en wordt ondertekend door voormelde deskundige.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-031d37c4d7eed075efe82da0 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 8. (vanaf 2025-01-01)
In artikel 5.6.1.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b0062133dd32db440003ca3b (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 9. (vanaf 2025-01-01)
In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-2b4b3c12820702c9add7a35b (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7)

```text
ART 10. (vanaf 2025-01-01)
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-5fb256ca445ec7079d9cddf6 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 91. (vanaf 2019-10-01)
In artikel 5.6.1.2.9, 5.6.1.3.15, 5.17.4.2.9 en artikel 5.17.4.3.17 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het derde lid vervangen door wat volgt:
"De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-32d4b3698e44e1d2a2bdca65 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 92. (vanaf 2019-10-01)
In artikel 5.6.1.2.11, § 6, en in artikel 5.6.1.3.17, § 5, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "afstandsregels" vervangen door het woord "scheidingsafstanden".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-17076f72a32c46f146b4c94e (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 93. (vanaf 2019-10-01)
In artikel 5.6.1.3.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "milieudeskundige in de disciplines grondwater of bodem" vervangen door de zinsnede "MER-deskundige erkend in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL";
2° in paragraaf 2 wordt het tweede lid vervangen door wat volgt:
"Voor tankenparken wordt, ten minste om de twee jaar, een grondwateronderzoek uitgevoerd conform de methode vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant, met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het voormelde laboratorium zelf. De goedkeuring is geldig voor maximaal drie jaar en wordt uitgevoerd conform een code van goede praktijk.";
3° aan paragraaf 2 wordt een derde lid toegevoegd, dat luidt als volgt:
"De exploitant meldt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in het tweede lid, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.".
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0d123e7e326b4592d3bf96e1 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 557. (vanaf )
In bijlage 5.17.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 juni 1996, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij het besluit van de Vlaamse Regering van 15 juni 1999, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in I, 1.1.7, wordt het woord “milieudeskundigel” vervangen door het woord “milieudeskundige”;
2° in I, 1.2.2, wordt vanaf 1 juni 2015 het woord “P3-producten” vervangen door de woorden “gevaarlijke vloeistoffen van groep 2 en brandbare vloeistoffen”;
3° in I, 3.3.2, worden de woorden “punt 6” vervangen door de woorden “punt 8”;
4° in I, 4.1, wordt vanaf 1 juni 2015 het woord “P3-producten” vervangen door de woorden “gevaarlijke vloeistoffen van groep 2 en brandbare vloeistoffen”;
5° in I, 4.3, a, wordt het woord “uitvoeringsdosier” vervangen door het woord “uitvoeringsdossier”;
6° in II, 2.1.1, wordt de herhaling van de woorden “de vormgevingstechnieken;” opgeheven;
7° in II, 2.1.1, laatste lid, wordt het woord “suplementaire” vervangen door het woord “supplementaire”;
8° in II, 2.5.1, wordt tussen de woorden “de detectie van gasvormige producten kan” en het woord “verwezenlijkt” het woord “worden” ingevoegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-daf2873f6abe2a59dd2d465d (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 558. (vanaf )
Vanaf 1 juni 2015 wordt in bijlage 5.17.6 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, de woorden “P1- en/of P2-produkten” vervangen door de woorden “gevaarlijke vloeistoffen van groep 1”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bfc0744fcab91da631835b5e (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 559. (vanaf )
Vanaf 1 juni 2015 wordt in bijlage 5.17.7, 1, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, tussen de woorden “gevaarlijke vloeistoffen” en de woorden “zijn veroorzaakt” de woorden “en brandbare vloeistoffen” ingevoegd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-e52d9819ca6f6b5fd4fdc16c (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 61. (vanaf 2017-02-23)
In punt 55 van bijlage 5.3.2 bij hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-5aa7cf2c90f622cf66d05980 (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 62. (vanaf 2017-02-23)
In punt 6 van bijlage 5.17.6 bij hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-1f0c486c4d98907898616366 (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 63. (vanaf 2017-02-23)
In bijlage 5.51.3 bij hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht :
1° in deel 2, punt A, tweede alinea, 4°, c), wordt de zinsnede "bijlage 15 B, punt 4) bij titel I van het Vlarem" vervangen door de zinsnede "bijlage 1.5.1.1.B, punt 4)";
2° in deel 4, punt 1.3, derde alinea, 1°, wordt de zinsnede "bijlage 15A. van titel I van het Vlarem" vervangen door de zinsnede "bijlage 1.5.1.1.A".
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### procurement-execution-rules-2013 p-c4d1b28b2b7abce02ecdf3bc (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 150.De diensten die het voorwerp van de opdracht uitmaken worden aan controles onderworpen teneinde vast te stellen of zij beantwoorden aan de voorschriften van de opdrachtdocumenten.
Indien de opdrachtdocumenten hierin voorzien, deelt de dienstverlener aan de [3 aanbesteder]3 bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 de datum mede waarop de diensten kunnen gecontroleerd worden.
[1 ...]1
----------
(1)<KB 2014-05-22/03, art. 17, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### procurement-execution-rules-2013 p-25bb6a3e15f27d3a6791055e (cited by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 151.§ 1. Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven. Wordt nochtans met een geschreven bevel gelijkgesteld, het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de leidend ambtenaar melding heeft gemaakt en dat door de [3 aanbesteder]3 niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief.
De bevelen duiden de wijzigingen aan die aan de oorspronkelijke bepalingen van de opdracht dienen te worden aangebracht.
§ 2. De onvoorziene diensten die de dienstverlener moet uitvoeren, de voorziene diensten die wegvallen en alle andere wijzigingen worden berekend tegen de eenheidsprijzen van de offerte of, als er geen zijn bepaald, tegen overeen te komen eenheidsprijzen.
§ 3. Elke wijziging van de opdrachtprijs gebeurt in overleg tussen de partijen op basis van een voorstel dat door de dienstverlener bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven.
Als geen akkoord wordt bereikt over de nieuwe eenheidsprijzen, stelt de [3 aanbesteder]3 ze ambtshalve vast, met behoud van alle rechten van de dienstverlener.
De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten, ondanks de betwistingen waartoe het vaststellen van nieuwe prijzen aanleiding kan geven.
§ 4. In geval van bijkomende diensten of wijzigingen aan de voorziene diensten, vermeldt het geschreven bevel, de verrekening of de bijakte :
1° ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht en van de aard van de wijzigingen en de bijkomende diensten;
2° ofwel de uitsluiting van iedere verlenging van de termijn.
§ 5. [1 Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de [3 aanbesteder]3 leiden tot één of meer verrekeningen, waarvan het geheel een vermindering van de vaste of minimale hoeveelheden veroorzaakt, heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht.]1
----------
(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de dienstverlener
```

### procurement-execution-rules-2013 p-6b2495e4770a37a2bfa81cbd (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 152. De dienstverlener draagt de volle aansprakelijkheid voor de fouten en nalatigheden die in de verleende diensten voorkomen, inzonderheid in de studies, de berekeningen, de plannen of in alle andere ter uitvoering van de opdracht door hem voorgelegde stukken.
In de architectuur- en ingenieursopdrachten loopt de aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek vanaf de voorlopige oplevering van het geheel van de werken waarop de studieopdracht van de dienstverlener slaat.
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5, lk-28388bba-2953-4dc7-b656-8c16251850da, lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 160.[1 De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke beëindiging van de diensten, waarvan de modaliteiten zijn vastgelegd in de opdrachtdocumenten. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingsstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het beëindigen van de diensten;
- indien de aanbesteder de factuur vóór het beëindigen van de diensten ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het beëindigen van de diensten.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 7. - Slotbepalingen
```

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (cited by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5, lk-28388bba-2953-4dc7-b656-8c16251850da, lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c267095f6bf096c5a4676eed (cited by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5, lk-28388bba-2953-4dc7-b656-8c16251850da, lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 161/1. [1 Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<Ingevoegd bij KB 2018-04-15/01, art. 14, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df08a8fb5b48dfc2a54f97dc (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5, lk-28388bba-2953-4dc7-b656-8c16251850da, lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1, lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 162. De Eerste Minister is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. [1 Bijlage 1. - Lijst van de in artikel 38/7, §1, bedoelde diensten.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 27-06-2017, p. 68375)
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 45, 004; Inwerkingtreding : 30-06-2017>
Art. N2.[1 Bijlage 2.
Inlichtingen die in de aankondiging van een wijziging als bedoeld in artikel 38/19, voor de wijzigingen zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking bereikt, moeten worden opgenomen
1. Naam, identificatienummer, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de aanbesteder en, indien het een andere dienst betreft, van de dienst waar nadere inlichtingen kunnen worden verkregen.
2. CPV-codes.
3. NUTS-code voor de hoofdlocatie van de werken in het geval van opdrachten voor werken of NUTS-code voor de hoofdplaats van levering of uitvoering voor opdrachten voor leveringen en diensten.
4. Omschrijving van de overheidsopdracht voor en na de wijziging: aard en omvang van de werken, aard en hoeveelheid of waarde van leveringen, aard en omvang van diensten.
5. Indien van toepassing, prijsstijging als gevolg van de wijziging.
6. Omschrijving van de omstandigheden die de wijziging noodzakelijk maakten.
7. Datum van de gunningbeslissing.
8. Indien van toepassing, naam, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de nieuwe opdrachtnemer(s).
9. Vermelding of de opdracht betrekking heeft op een project en/of programma dat met middelen van de Europese Unie wordt gefinancierd.
10. Naam en adres van de toezichtsinstantie en de verhaalinstantie en eventueel de instantie bevoegd voor bemiddelingsprocedures. Preciseringen betreffende de termijn voor beroepsprocedures of, in voorkomend geval, naam, adres, telefoonnummer, fax en e-mailadres van de dienst waar deze inlichtingen kunnen worden verkregen.
11. Datum of data van en verwijzing(en) naar eerdere bekendmakingen in in het Bulletin der Aanbestedingen en/ of het Publicatieblad van de Europese Unie ten aanzien van de opdracht(en) waar deze aankondiging betrekking op heeft.
12. Datum van verzending van de aankondiging.
```

### flemish-vlarem-ii-1995 p-4f413e0598b86dc694f12ed4 (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART. 4.4.5.1. (vanaf 2014-10-04)
Toepassingsge­bied
De bepalingen van deze afdeling zijn van toe­pas­sing op de in de eerste klasse inge­deelde inrichtingen waarvan de totaal door de inrich­ting geloosde emis­sies voor één of meer para­me­ters meer bedragen dan de volgende emis­sie­waarden:
parameter | emissiewaarde in kg/uur
stikstofoxyden (uitgedrukt in NO2) | 40
zwaveldioxyde | 60
zwevende deeltjes (stof) | 15
chloor en zijn gasvormige anorganische verbindingen, uitgedrukt als Cl | 20
fluor en zijn gasvormige anorganische verbindingen, uitgedrukt als F | 1
koolmonoxyde | 1.000
Onder voormelde emissiewaarde wordt ver­staan de gemiddelde waarde per bedrijfsuur van de emissies over één kalenderweek onder de inzake luchtver­ont­reiniging meest ongun­stige be­drijfs­omstandighe­den.
```

### flemish-vlarem-ii-1995 p-89adb266b24b90d8eaf084f0 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART. 4.5.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-344d2acc6424eb3f1c86cf79 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds.
```

### flemish-vlarem-ii-1995 p-36f3df8fa4033bb7f3af6812 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-0852d0c945efa0be7ca642f6 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:
Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A).
```

### flemish-vlarem-ii-1995 p-dbf8cc3216ae0602702e5d5b (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 van dit besluit aangegeven richtwaarde voor de verschillende gebieden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-63760dffdb558c0babdaa1c1 (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36)

```text
§ 1. De Vlaamse Milieumaatschappij verstrekt, via de geëigende kanalen, jaarlijks aan de Europese Commissie :
1° voor elk zwemwater de bij de controles verkregen resultaten;
2° de zwemwaterkwaliteitsbeoordeling overeenkomstig artikel 3 van deel II van bijlage 2.3.3;
3° een beschrijving van de belangrijkste beheersmaatregelen die werden genomen.
Ze verschaft die informatie uiterlijk op 31 december van elk jaar met betrekking tot het voorafgaande badseizoen. Ze begint daarmee nadat de eerste zwemwaterkwaliteitsbeoordeling is uitgevoerd.
```

### flemish-vlarem-ii-1995 p-ff4b6a4e009c3c82c3d3037f (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36)

```text
§ 2. De Vlaamse Milieumaatschappij stelt, via de geëigende kanalen, de Europese Commissie jaarlijks, voor het begin van het badseizoen, in kennis van alle als zwemwater aangewezen wateren en van de redenen voor een mogelijke wijziging ten opzichte van het voorgaande jaar. Ze doet dit voor het eerst voor de aanvang van het eerste badseizoen na 24 maart 2008.
BIJLAGE 2.2.2. (vanaf )
[Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met
bewoonde vertrekken gelden de aangegeven waaraan het specifieke geluid van een inrichting wordt getoetst.
| Richtwaarden in dB(A) voor binnenshuis
Gebied | overdag | ‘s avonds | ’s nachts
1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25
2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31
woongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28
(ing. BVR 19 januari 1999, art. 265, I: 1 mei 1999)]
BIJLAGE 4.1.8. (vanaf )
[... (opgeh. BVR 2 april 2004, art. 9, I: 14 juni 2004)]
BIJLAGE 4.4.4. (vanaf )
```

### flemish-vlarem-ii-1995 p-be6e023e597e4fd96d7edcff (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36)

```text
§ 1. Het controlemeetprogramma omvat de procedure zoals weergegeven in het hierna volgende schema:
schema: niet opgenomen
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-8b7ae6217e86f24e31c9bb9a (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 3. De in de §§ 1 en 2 bedoelde milieu­audit vindt plaats op kosten van de exploi­tant. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996)]
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-4ef0d29e748837a39c610a2c (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART 19. (vanaf 2017-02-23)
In artikel 4.4.7.2.10, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 januari 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-508f6b4595fb33da7d04b83c (cited by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART 20. (vanaf 2017-02-23)
In artikel 4.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 2 vervangen door wat volgt :
" § 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3 en 4.5.4 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-110d90c4f0db2bec88998a8d (context by lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36, lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
ART 21. (vanaf 2017-02-23)
In artikel 5.2.2.8.6, § 3, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 maart 2008, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-1ed75e5ee943caa77491675e (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-7b68ed1ec3ef91166413cf7a (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Alleen de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd.
```

### flemish-vlarem-ii-1995 p-d1b1b35c1aab2303c9696856 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§6. Wanneer de houder een inhoud heeft die groter is dan 2000 l, is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-vlarem-ii-1995 p-b3784556879cdd56a2093b1d (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§7. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.
Als de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-3c832ac7891231cca154d487 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§8. Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut.
```

### flemish-vlarem-ii-1995 p-b89317f59c41315858f20f74 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-714f2221e0e89fdcf5244271 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.6. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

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

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-c4cb2363e2a5488d89690daa (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cb61e6c6bf152134f3967db (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem beantwoordt aan bijlage 5.17.3.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d79843a422a20cd31df8f708 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2066abc0cb4ccb55f3260cb9 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0e750cff379292e46eb2c889 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Alleen de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8a75e41d956ed890a93bfbaa (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§6. Wanneer de houder een inhoud heeft die groter is dan 2000 l, is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5894321e730346c046fa7e02 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§7. Tenzij anders vermeld in de milieuvergunning, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.
Als de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-34b6335e493a5c5abb9e05d4 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§8. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5efbec4bf3989b8fbc0f3dd5 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a11e300b000b0e075380ed75 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
Art. 5.17.4.2.6. §1. De controle op de bouw gebeurt overeenkomstig bijlage 5.17.2.
De controle van afzonderlijk gebouwde houders wordt uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige.
De controle van in serie gebouwde houders mag beperkt worden tot één prototype. De prototypekeuring wordt uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen waarvan de erkenning toelaat prototypekeuringen uit te voeren.
Het verslag van deze keuring vermeldt de uitgevoerde controles en dient ondertekend te worden door voormelde deskundige.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-dae1bedaa09ce26d3f7d7b0f (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 35. (vanaf 2017-02-23)
In artikel 5.17.4.2.4, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-89847a82fe35d1f103cd8723 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 36. (vanaf 2017-02-23)
In artikel 5.17.4.2.5, § 7, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-bffd766c578d12eea3644a2d (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 37. (vanaf 2017-02-23)
In artikel 5.20.2.7, § 4, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 april 2004 en vervangen bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-027b04894b0dd4a6daf91966 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
ART 33. (vanaf 2025-01-01)
In artikel 5.17.4.2.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e0c19538501f2c090de0ecbb (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 34. (vanaf 2025-01-01)
In artikel 5.17.4.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d64add1b5dc1e4c50ff618aa (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART 35. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-753a0f5c3cc660c4dd19e5b3 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen.
Het rookverbod en het verbod vuur of open vlam te gebruiken wordt op de houders of in de nabijheid ervan in overeenstemming met de reglementair voorgeschreven pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-ba93d4597bab6d768083e3e6 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is.
```

### flemish-vlarem-ii-1995 p-71b1f284221cf267c07fe95b (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§3. De houders, steunen en metalen toebehoren van houders van gassen gerangschikt in groep 1, worden met de aarde verbonden, zodanig dat de statische elektriciteit, die eventueel ontwikkeld wordt, afgeleid wordt.
Bij het overtappen staan de tankwagens en de spoortankwagens onder dezelfde spanning als de buisleidingen van de vaste installatie.
Zij worden onbeweeglijk gemaakt door middel van remmen en aangepaste wiggen.
```

### flemish-vlarem-ii-1995 p-2891c03bb3f592263ca93097 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.14. (vanaf 2015-06-01)
Bescherming tegen brand<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-8fedee67080b277e8e2714c6 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.13. (vanaf 2015-06-01)
Afsluiting van houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
De pompen en de houders worden omringd door een stevige en onbrandbare afsluiting. De toegang binnen deze afsluiting is verboden aan elke persoon die er door zijn dienst niet geroepen is. Het toegangsverbod wordt op zichtbare wijze op de afsluiting vermeld.
Wat de houders met een inhoudsvermogen kleiner of gelijk aan 3000 liter bovengronds of 5000 liter ondergronds betreft, mag deze afsluiting afgeschaft worden, op voorwaarde dat de bijhorigheden behalve magnetische inhoudmeter en veiligheidsklep, die zouden kunnen lekken, van een beschermingskap voorzien zijn.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f815137d2214d3958c36dae6 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen.
Het rookverbod en het verbod vuur of open vlam te gebruiken wordt op de houders of in de nabijheid ervan in overeenstemming met de reglementair voorgeschreven pictogrammen aangeduid.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bf051aaaaa3a5d276107be48 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6c12e1a40cac233d429240c6 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§3. De houders, steunen en metalen toebehoren van houders van gassen gerangschikt in groep 1, worden met de aarde verbonden, zodanig dat de statische elektriciteit, die eventueel ontwikkeld wordt, afgeleid wordt.
Bij het overtappen staan de tankwagens en de spoortankwagens onder dezelfde spanning als de buisleidingen van de vaste installatie.
Zij worden onbeweeglijk gemaakt door middel van remmen en aangepaste wiggen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d231159b672c06a6c6ab57cd (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
Art. 5.17.3.3.16. Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de milieuvergunning.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1d140083a3bf72959ba7b67e (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
Art. 5.17.3.3.17. Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de milieuvergunning;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-09f1dd56d00f3a4009276669 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 266. (vanaf )
In artikel 5.17.3.12, §1, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, worden de woorden “of een milieudeskundige erkend in de disciplines grondwater of bodem” vervangen door de woorden “en een MER-deskundige erkend in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-permit-government-decree-2015 p-4c98356f99a2da63cb233fcc (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.3.3.16, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-77474c0f6836562cba0875e5 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-6ed65f47c9222171d32afcdb (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.4.1.3, § 1, § 3 en § 4, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-ae2463e9880941c278caabf4 (cited by lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds.
```

### flemish-vlarem-ii-1995 p-b95b1a92e573493492d2bc08 (context by lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 2. De bepalingen van paragraaf 1 zijn niet van toepassing op de muziekactiviteiten, vermeld in artikel 6.7.1, op voorwaarde dat het college van burgemeester en schepenen toelating heeft verleend overeenkomstig artikel 6.7.3, § 3. Het college van burgemeester en schepenen van de gemeente waarin de muziekactiviteit plaatsvindt, kan beperkende maatregelen opleggen, bijvoorbeeld voor het maximaal toegelaten geluidsniveau of voor de duur van de muziekactiviteit.
```

### flemish-vlarem-ii-1995 p-65acd787428e85290efed60b (cited by lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 3. De metingen worden uitgevoerd overeenkomstig de bepalingen voor binnenshuis, vermeld in artikelen 2 en 3 van bijlage 4.5.1.
BIJLAGE 2.2.1. (vanaf 2014-10-04)
GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT
Overdag | ‘s Avonds | ‘s Nachts
1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30
2˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van industriegebieden niet vermeld sub 3˚ of van gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen | 50 | 45 | 45
3˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van gebieden voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, van dienstverleningsgebieden of van ontginningsgebieden, tijdens de ontginning | 50 | 45 | 40
4˚ Woongebieden | 45 | 40 | 35
5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55
6˚ Recreatiegebieden, uitgezonderd gebieden voor verblijfsrecreatie | 50 | 45 | 40
7˚ Alle andere gebieden, uitgezonderd: bufferzones, militaire domeinen en deze waarvoor in bijzondere besluiten milieukwaliteitsnormen worden vastgelegd | 45 | 40 | 35
8˚ Bufferzones | 55 | 50 | 50
9˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van voor grindwinning bestemde ontginningsgebieden tijdens de ontginning | 55 | 50 | 45
10° Agrarische gebieden | 45 | 40 | 35
Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing.
BIJLAGE 2.3.2. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-80dd5837db061cfd140ad471 (context by lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
Art. 1.
```

### flemish-vlarem-ii-1995 p-0c0d1f93bc57422230b0fa66 (context by lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02)

```text
§ 6. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.1 en 4.5.6.3 in bijlage 4.5.6 bij dit reglement.
```

### procurement-execution-rules-2013 p-71a4e78024c2ddb7e704d21d (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 153.De diensten die niet beantwoorden aan de bepalingen en de voorwaarden van de opdracht of niet werden verleend overeenkomstig de regels van de kunst, dienen door de dienstverlener te worden herbegonnen. Zo niet geschiedt dit door het nemen van een ambtshalve maatregel door de [1 aanbesteder]1 op kosten en risico's van de dienstverlener, via een van de middelen van optreden vermeld in artikel 155. De dienstverlener stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-c42aceffc9c7a63c965f8722 (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 154.De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde. In voorkomend geval vermelden de opdrachtdocumenten de berekeningsbasis van de boetes.
Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn. De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn. Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing.
De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, en met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit.
Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt.
Indien de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn en een eigen bedrag, wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
Indien de opdracht niet uit delen of fasen in de zin van het vijfde lid bestaat, doch de opdrachtdocumenten dat gedeeltelijke uitvoeringstermijnen bepalen zonder deze daarom als bindend aan te wijzen, moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden.
----------
(1)<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-b7728f4caaf9233b74c91698 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 155.§ 1. Wanneer wordt overgegaan tot ambtshalve maatregelen in de vorm van uitvoering in eigen beheer of van opdracht voor rekening, worden de extra kosten uitsluitend berekend op de diensten die de in gebreke gebleven dienstverlener gehouden was uit te voeren en die werkelijk werden besteld bij de nieuwe dienstverlener of uitgevoerd in eigen beheer. Er wordt evenwel geen rekening gehouden met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, noch met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit, die de prijzen van de in gebreke gebleven dienstverlener of van de nieuwe dienstverlener hadden kunnen wijzigen. De prijzen die voor de berekening van de extra kosten in aanmerking komen, worden desgevallend verhoogd met de belasting over de toegevoegde waarde.
De boetes wegens laattijdige uitvoering blijven lopen ten laste van de in gebreke gestelde dienstverlener tot de werkelijke datum van uitvoering van de diensten en, in geval van opdracht voor rekening, uiterlijk tot het verstrijken van de termijn voor de uitvoering van ambtswege.
§ 2. De diensten die worden uitgevoerd voor rekening worden gekeurd en opgeleverd volgens de voorschriften van de oorspronkelijke opdracht.
Aan de dienstverlener die in gebreke is gesteld wordt behoorlijk kennis gegeven van de plaats waar en van de datum waarop de proeven zullen worden verricht. Hij mag er bij aanwezig zijn of er zich laten vertegenwoordigen, tenzij de nieuwe dienstverlener zich hiertegen verzet wanneer de keuringsverrichtingen in diens instellingen moeten plaatsvinden. In dit geval kan de in gebreke gestelde dienstverlener de mededeling van het resultaat van de het nazicht en de keuring eisen.
§ 3. De in gebreke gestelde dienstverlener draagt eveneens de kosten voor het plaatsen van de opdracht voor rekening. Ongeacht de voor de opdracht gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht bepaald, met een maximum van vijftien duizend euro.
----------
(1)<KB 2017-06-22/01, art. 47, 004; Inwerkingtreding : 30-06-2017>
Oplevering van de opdracht
```

### procurement-execution-rules-2013 p-79ed2856a266ed4661965719 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46.De vertragingsboetes zijn onafhankelijk van de in artikel 45 bedoelde straffen. Zij zijn eisbaar zonder ingebrekestelling door het eenvoudig verstrijken van de uitvoeringstermijn zonder opstelling van een proces-verbaal en worden van rechtswege toegepast voor het totaal aantal dagen vertraging.
Onverminderd de toepassing van de vertragingsboetes, vrijwaart de opdrachtnemer de [1 aanbesteder]1 in voorkomend geval tegen elke schadevergoeding die deze aan derden verschuldigd is op grond van zijn vertraging in de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2ac228f5e0746d564f9bc57d (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46/1. [1 De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 47.§ 1. Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, inactief is gebleven of middelen heeft aangevoerd die door de [2 aanbesteder]2 als niet gerechtvaardigd worden beoordeeld, kan deze laatste de ambtshalve maatregelen vermeld in paragraaf 2 treffen.
De [2 aanbesteder]2 mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44, § 2, af te wachten wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven.
§ 2. De ambtshalve maatregelen zijn :
1° het eenzijdig verbreken van de opdracht, in welk geval de [4 aanbesteder, behoudens in het in artikel 49, eerste lid, 1°, bedoelde geval, van rechtswege]4 het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag. Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;
2° de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;
3° het sluiten van één of meerdere opdrachten voor rekening met één of meerdere derden voor het geheel of een deel van de nog uit te voeren opdracht.
De maatregelen onder het eerste lid, 2° en 3°, worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer. Nochtans vallen de vertragingsboetes en straffen die bij de uitvoering van een opdracht voor rekening worden toegepast, ten laste van de nieuwe opdrachtnemer.
§ 3. De beslissing van de [2 aanbesteder]2 om tot de gekozen ambtshalve maatregel over te gaan, wordt bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt.
Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel.
Wanneer tot het sluiten van een overeenkomst voor rekening wordt overgegaan, wordt een exemplaar van de opdrachtdocumenten aangaande de te sluiten opdracht, bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer verzonden.
§ 4. Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten. In het tegenovergestelde geval komt het verschil ten goede aan de [2 aanbesteder]2.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>
Overige sancties
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 49.[1 Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, geen middelen heeft aangevoerd of middelen heeft aangevoerd die door de aanbesteder als niet gerechtvaardigd worden beoordeeld, treft deze laatste één of meer van de volgende maatregelen, indien hij op eender welk ogenblik vaststelt dat de opdrachtnemer de bepa lingen van artikel 5, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd:
1° de toepassing van een ambtshalve maatregel. In geval van eenzijdige verbreking van de opdracht door de aanbesteder, brengt dit niet met zich mee dat deze laatste het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag;
2° indien het een aannemer van werken betreft, een voorstel tot sanctie bij toepassing van artikel 19 van de wet van 21 maart 1991 houdende regeling van de erkenning van aannemers van werken;
3° de in artikel 48 bedoelde beslissing tot uitsluiting.
Wanneer de aanbesteder op grond van het onderhavige artikel een maatregel neemt, deelt deze dit onverwijld mee aan de auditeur-generaal van de Belgische Mededingings autoriteit. De melding bevat een omschrijving van de betreffende opdracht, een kopij van de voornaamste stukken en een verwijzing naar het onderhavige artikel.]1
----------
(1)<KB 2017-06-22/01, art. 27, 004; Inwerkingtreding : 30-06-2017>
Teruggave vertragingsboetes en straffen
```

### procurement-execution-rules-2013 p-74f4dacf3cbe99cea51b5afe (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 50.§ 1. De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :
1° geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de [2 aanbesteder]2, hetzij [3 aan de bij artikel 38/9, § 1, bedoelde omstandigheden]3 voor zover deze zich hebben voorgedaan vóór het verstrijken van de contractuele termijnen, in welke gevallen vanaf de datum waarop de betrokken betaling diende te geschieden, op de teruggegeven boetes van rechtswege een intrest dient uitbetaald te worden tegen de rentevoet bepaald in artikel 69;
2° gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties. Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht, voor zover de uitgevoerde [1 prestaties]1 evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te beëindigen.
§ 2. [3 De in artikel 38/15 bedoelde indieningsvoorwaarden zijn van toepassing]3 op de feiten en omstandigheden die ingeroepen worden bij de aanvragen tot teruggave van de bij § 1, 1°, bedoelde vertragingsboetes.
§ 3. Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf :
1° de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;
2° de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft.
----------
(1)<KB 2014-02-07/10, art. 70, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2c637bd9a99e2b743ead9cc5 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 51. De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering.
Deze teruggave is afhankelijk van de voorwaarde dat de opdrachtnemer alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen.
Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50, § 3.
Afdeling 8.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-ce581678b0f3378542596c53 (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
§ 6. Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd, en dit alles wat ook de nationaliteit en de verblijfplaats van het tewerkgesteld personeel zij.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-923296e35a741f9d43760a8d (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9, lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 78/1. [1 Bij de opdrachten voor werken geplaatst door een aanbestedende overheid, moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken. Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen.
De onderhavige bepaling doet geen afbreuk aan in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>
Organisatie van de bouwplaats
```

### procurement-execution-rules-2013 p-dd7b29189fe7b1fd1a325b20 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 79.Onverminderd de wetgeving betreffende het welzijn van de werknemers bij de uitvoering van hun werk, staat de aannemer in voor de orde op de bouwplaats tijdens de duur van de werken, en is hij verplicht, in het belang van de ambtenaren van de [1 aanbesteder]1 en van derden, zowel als in dat van zijn eigen personeel, alle nodige maatregelen te treffen om hun veiligheid te waarborgen.
De aannemer treft op zijn volle verantwoordelijkheid en op zijn kosten al de maatregelen die onontbeerlijk zijn voor de bescherming, de instandhouding en de integriteit van de bestaande constructies en werken. Hij neemt tevens alle voorzorgen die door de bouwkunst en door de bijzondere omstandigheden worden vereist om de naburige eigendommen te vrijwaren en om te vermijden dat daarin door zijn schuld stoornissen worden veroorzaakt.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### employment-contracts-act-1978 p-4cd7c04021223aecd74b5524 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-08ecacc5661819c036aa87de (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1� ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2� in de speelzalen;
[1 3� door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### procurement-execution-rules-2013 p-f9ccf6a71aa8d888c875406b (context by lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 77.Het terrein dat door de werken of het bouwwerk wordt ingenomen, wordt door de [1 aanbesteder]1 gratis ter beschikking gesteld van de aannemer. Buiten dat terrein zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden, die hij voor de uitvoering van de opdracht nodig acht. Wil de [1 aanbesteder]1 de aannemer deze gronden geheel of ten dele verschaffen, dan wordt dit aangeduid in de opdrachtdocumenten.
Wanneer lokalen ter beschikking van de aannemer gesteld worden voor om het even welk gebruik, moet hij die lokalen in goede staat houden zolang hij ze in gebruik heeft, en moet hij ze desgevraagd op het einde van de opdracht in hun oorspronkelijke staat herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-c1b6929cb1ba59b36bcc07eb (cited by lk-3d25d48a-318e-47d3-a89c-49d79960ad74)

```text
Art. 78.§ 1. Ongeacht of zij voortvloeien uit de wet dan wel uit paritaire overeenkomsten op nationaal, gewestelijk of lokaal niveau, zijn alle wettelijke, reglementaire of conventionele bepalingen inzake de algemene arbeidsvoorwaarden, veiligheid en hygiëne, toepasselijk op al het personeel van de bouwplaats.
De aannemer neemt de nodige maatregelen zodat alle belanghebbenden de teksten van de collectieve overeenkomsten die op de bouwplaats van toepassing zijn, kunnen raadplegen.
§ 2. De aannemer, eenieder die in enig stadium als onderaannemer optreedt en eenieder die personeel ter beschikking stelt, is verplicht zijn personeel de lonen, bijlonen en vergoedingen te betalen tegen de prijs die is vastgesteld ofwel bij wet, ofwel door collectieve overeenkomsten gesloten door paritaire comités of door ondernemingsovereenkomsten.
§ 3. De aannemer houdt te allen tijde een dagelijks bijgewerkte lijst van al het personeel dat hij op de bouwplaats tewerkstelt, ter beschikking van de [1 aanbesteder]1 op een door deze op de bouwplaats aangeduide plaats.
Deze lijst bevat minstens de volgende individuele inlichtingen :
1° de naam;
2° de voornaam;
3° de geboortedatum;
4° het beroep;
5° de kwalificatie;
6° de reële prestaties per dag, op de bouwplaats geleverd;
7° [2 ...]2
[2 De onderhavige paragraaf is niet van toepassing op de opdrachten van werken waarvoor het in artikel 31ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoelde aanwezigheidsregistratiesysteem of -wijze op de werf verplicht is.]2
[2 § 3/1. De opdrachtnemer maakt, op eerste verzoek van de aanbesteder, de gegevens omtrent de uurlonen over, wanneer deze niet rechtstreeks kunnen geraadpleegd worden door de aanbesteder.]2
§ 4. De aannemer zorgt ervoor dat eenieder die in enig stadium als onderaannemer optreedt of personeel ter beschikking stelt op de bouwplaats, een dagelijks bijgewerkte lijst van al zijn op de bouwplaats tewerkgesteld personeel ter beschikking houdt van de [1 aanbesteder]1 op een door haar op de bouwplaats aangeduide plaats.
De verantwoordelijkheid voor het opstellen van deze lijst berust bij de onderaannemer of bij de persoon die personeel ter beschikking stelt. De lijst bevat de inlichtingen die in paragraaf 3 bedoeld worden.
§ 5. Alvorens zijn werk aan te vatten, maakt de aannemer, wat hem betreft, het volledig adres in België bekend waar de afgevaardigden van de [1 aanbesteder]1 zich op eenvoudig verzoek hiernagenoemde documenten ter beschikking kunnen doen stellen :
1° de individuele periodieke loonstaten, volgens het door de sociale wetgeving voorgeschreven model, van ieder op de bouwplaats werkend arbeider;
2° de periodieke aangifte aan de bevoegde dienst inzake sociale zekerheid.
Deze verplichting van de aannemer geldt ook wat de personen betreft die in enig stadium als onderaannemer optreden of personeel ter beschikking stellen, vooraleer zij hun werken aanvatten.
```

### procurement-execution-rules-2013 p-0f7eb757a5509d7280571874 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12.[1 § 1. De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden.
§ 2. In volgende gevallen doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):
1° wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers overeen komstig artikel 73, § 1, van het koninklijk besluit klassieke sectoren, artikel 72 van het koninklijk besluit speciale sectoren of artikel 79 van het koninklijk besluit defensie en veiligheid, al naargelang ;
2° wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer.
Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder.
Enkel in het in het eerste lid, onder 2°, bedoelde geval, staat de aanbesteder in voor de financiële en economische draagkracht en de technische en beroepsbekwaamheid van de betreffende onderaannemer(s).
§ 3. Wanneer de opdrachtnemer bepaalde onderaannemers in zijn offerte heeft voorgedragen overeenkomstig artikel 74 van het koninklijk besluit klassieke sectoren, artikel 73 van het koninklijk besluit speciale sectoren of artikel 140 van het koninklijk besluit defensie en veiligheid, al naargelang, kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer.
Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s) omdat deze zich in een uitsluitingsgrond bevind(en)t.
§ 4. Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek.]1
----------
(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-99a72111c44daa4a54ba7bd8 (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 41.Inzake keuringen worden onderscheiden :
1° de voorafgaande keuring als bedoeld in artikel 42;
2° de a posteriori uitgevoerde keuring als bedoeld in artikel 43;
3° voor de opdrachten voor diensten, de andere eventueel door de opdrachtdocumenten voorziene keuringswijzen.
[2 De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55, § 1, van de wet en de bepalingen van de opdrachtdocumenten.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>
Voorafgaande keuring
```

### procurement-execution-rules-2013 p-2ea08666f7360bded75ee32b (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 42.§ 1. De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd.
De keuring kan tijdens verschillende productiestadia worden verricht.
De producten die in een bepaald stadium niet aan de gestelde keuringsproeven voldoen, worden beschouwd zich niet in een staat te bevinden om voor keuring te worden aangeboden.
Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen of op zijn minst aan de regels van goed vakmanschap en aan de voorwaarden van de opdracht beantwoorden.
Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten. De opdrachtdocumenten bepalen hoeveel producten vernietigd zullen worden.
Wanneer de [1 aanbesteder]1 vaststelt dat het ter keuring aangeboden product niet in de voorwaarden verkeert om te worden onderzocht, wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd. De aanvraag wordt opnieuw gesteld van zodra het product klaar is voor keuring.
§ 2. Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd. Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij vóór het in gebruik nemen, hetzij bij het verwerken, hetzij na de uitvoering van de opdracht maar vóór de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan.
De eventuele vervanging van de gebrekkige producten doet voor de opdrachtnemer geen afbreuk aan de verplichtingen die voortvloeien uit de bepalingen van de artikelen 64, 65 en 92.
§ 3. Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan :
1° dertig dagen;
2° zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd.
Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
A posteriori uitgevoerde keuring
```

### procurement-execution-rules-2013 p-e1d37975438d494a64903b0d (context by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 43.§ 1. Ongeacht of er in een voorafgaande keuring is voorzien, kan voor de in de opdrachtdocumenten gespecifieerde categorieën van prestaties een keuring a posteriori worden verricht na de uitvoering van deze prestaties.
Deze keuringen en het nemen van stalen geschieden op tegenspraak overeenkomstig de voorschriften van de opdrachtdocumenten die de draagwijdte ervan nader bepalen.
§ 2. De [1 aanbesteder]1 deelt de resultaten van de keuring mee binnen de volgende termijnen na de uitvoering ervan :
1° dertig dagen;
2° zestig dagen indien de keuringsformaliteiten in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
§ 3. Voor de prestaties die aan een a posteriori uitgevoerde keuring onderworpen zijn, wordt :
1° hetzij in een specifieke aanvullende borgtocht voorzien;
2° hetzij op de betalingen van die prestaties een inhouding verricht totdat de resultaten van de keuring bekend zijn.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 7. - Actiemiddelen van de [1 aanbesteder]1
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
In gebreke blijven en sancties
```

### procurement-execution-rules-2013 p-225c89d741b8e0b6d291bb9c (context by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 40.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Soorten keuringen
```

### procurement-execution-rules-2013 p-fe3a368e6f1b061079d04b62 (context by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 16.[1 Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen. De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag.]1
----------
(1)<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>
Afzonderlijke opdrachten
```

### procurement-execution-rules-2013 p-86d335975f20a00cea1ccdf0 (cited by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 17.§ 1. Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten.
De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen. De [1 aanbesteder]1 kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten.
§ 2. Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertrouwelijkheid
```

### procurement-execution-rules-2013 p-4477ef7fd71466da1de0d397 (context by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 18.§ 1. De opdrachtnemer en de [1 aanbesteder]1 die bij de uitvoering van de opdracht kennis hebben van informatie of documenten of gegevens van gelijk welke aard ontvangen die als vertrouwelijk worden aangemerkt en met name betrekking hebben op het voorwerp van de opdracht, de vereiste middelen voor de uitvoering ervan en op de werking van de diensten van de [1 aanbesteder]1, nemen de nodige maatregelen om te voorkomen dat deze informatie, documenten of gegevens aan derden worden medegedeeld die er geen kennis mogen van nemen.
§ 2. De opdrachtnemer die bij de uitvoering van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de [1 aanbesteder]1 of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
De [1 aanbesteder]1 die in het kader van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de opdrachtnemer of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
§ 3. De opdrachtnemer neemt in zijn contracten met de onderaannemers de verplichtingen inzake vertrouwelijkheid over die hij dient na te komen voor de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 2. - Intellectuele rechten
Gebruik van de resultaten
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-4ec796e74e46ce39361fe3e8 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1.
Afhankelijk van de opslagcapaciteit gelden overeenkomstig bijlage 5.17.1 verschillende scheidingsafstanden.
De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel.
```

### flemish-vlarem-ii-1995 p-bd7bdf29d1cde1758af8fe6b (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.10. (vanaf 2015-06-01)
De elektrische installatie
```

### flemish-vlarem-ii-1995 p-4ee5bea83819e35782dc601c (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§1. Met behoud van de toepassing van het Algemeen Reglement op de Elektrische Installaties zijn de volgende voorschriften van toepassing op de elektrische installaties voor opslagplaatsen van gassen behorende tot groep 1:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° binnen de veiligheidszones, begrensd door de afstandsregels tot lokalen zonder open vuurverbod, vermeld in artikel 5.17.3.3.3, betreffende gassen andere dan vloeibaar gemaakte handelspropaan, -butaan of mengsels daarvan in vaste ongekoelde houders, en in artikel 3 van het hogervermelde koninklijk besluit van 21 oktober 1968, wordt het aantal elektrische apparaten beperkt tot het hoogst nodige minimum; enkel laagspanningsstroom is er toegelaten; ontladingslampen van de categorieën A en B zijn evenwel toegelaten;
2° voor de voeding van de motoren met een minimum vermogen van 100 pk mag de voedingsspanning tussen de fazen 3000 Volt bedragen, onder volgende voorwaarden:
a) de hele installatie is gepantserd;
b) de dispersieweerstand van de aarding bedraagt maximum 1 Ohm;
3° een buiten de in punt 1° vermelde ruimten geplaatste schakelaar, die alle polen uitschakelt, moet het mogelijk maken de installatie volledig af te zonderen;
4° de hele elektrische installatie of elk onderdeel van de installatie mag slechts dienen voor het bedienen of beschermen van de elektrische toestellen gebruikt in bedoelde installaties;
5° de wijze van beveiliging van de elektrische toestellen voor opslagplaatsen voor handelsbutaan, -propaan en mengsels daarvan moet zijn:
a) hetzij de intrinsieke veiligheid, bepaald in de norm NBN 683;
b) hetzij de ontploffingsvaste omhulsels bepaald in de norm NBN 286;
c) hetzij de omhulsels met inwendige overdruk, bepaald in de norm NBN 716;
d) hetzij de zandvulling;
6° de elektrische toestellen mogen slechts gebruikt worden binnen de perken van de toepassing waarvoor ze werden vervaardigd;
7° de enige toegelaten montages voor de elektrische leidingen zijn de volgende:
a) de montage onder TIAF buizen, bepaald in de norm NBN 45;
b) de kabels met minerale isolatie, bepaald in de norm NBN 693;
c) de kabels waarvan de isolering beschermd is door een waterdichte geaarde bewapening;
d) de gepantserde soepele geaarde kabels.
e) elke andere uitvoering die conform is aan het Algemeen Reglement op de Elektrische Installaties en die door een milieudeskundige in de discipline elektrische installatiesis goedgekeurd.
```

### flemish-vlarem-ii-1995 p-3fb8fc3fac2e6b16d7f650af (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
§2. Iedere andere montage of toestel dan deze vermeld in paragraaf 1, is toegelaten als ze dezelfde waarborgen inzake hermetische dichtheid en mechanische weerstand biedt.
```

### flemish-vlarem-ii-1995 p-4678ae5852dbb869977742f2 (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
ART. 5.17.3.3.7. (vanaf 2015-06-01)
Attest van goedkeuring<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen stelt een attest van goedkeuring op dat de door de constructeur verstrekte documenten, de gedetailleerde opgave van de controles, nazichten, onderzoeken en beproevingen, welke hij zelf uitgevoerd heeft, vermeldt.
In het attest van goedkeuring besluit de erkende milieudeskundige zonder dubbelzinnigheid dat de houder al of niet in overeenstemming is met de voorschriften van een code van goede praktijk in functie van het in de houder op te slagen gas.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c45ae4374721a8924be7fe4a (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
Art. 5.17.3.3.14. Bescherming tegen brand
```

### flemish-permit-government-decree-2015 p-507b1da4e4fc1d9e5c39fd1f (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-0dcc826691a7cf1bbfb13c9e (cited by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-5a7940466f58594169c549cc (context by lk-7381d4ce-1ab0-45fe-bfd9-8874f7191aac)

```text
In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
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

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-7b74b769-6d8f-4b83-95ba-0341dd17c20b)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### fps-employment-posting-sheet-pc124-en p-453e541c5ea228bed0a9d6d6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed.
```

### fps-employment-posting-sheet-pc124-en p-583fee2be53e569af42e5c0c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the
working hours and the schedules used in the company to the changes in the activity of the company.
4.4.2 Normal work regime 8 hours per day
```

### fps-employment-posting-sheet-pc124-en p-f83f5e647cffb7f5041aec3d (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with
compulsory rest on Saturday and Sunday.
4.4.3 9 hours per day – implementation
```

### fps-employment-posting-sheet-pc124-en p-dfd9a2b9f2ed8378dd703d34 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 7 of the R.D. No 213
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-fa00ea582478f59b5bb5fa7b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining
Committee for the Building Sector may be derogated from the compulsory rest on Saturday for the
blue collar worker who is on that day at the service of clients in the companies trading in building
materials.
The blue collar work who is employed on Saturday is entitled to a compensatory rest the duration of
which is equal to the hours worked on Saturday.
With a specific authorization, a derogation from the compulsory Saturday rest period is also possible
for the delivery of building materials (with the exception of the delivery of ready-mix concrete). This
specific authorization is granted through the same procedure and under the same conditions as for
the manual workers who are in customer service on Saturdays.
4.4.8 Pushing the limits of the beginning and end of the working day
```

### pc124-cao-2005-12-22-working-time p-dbcdc2276a50940e23cfc77b (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 52. De werkgever houdt voor elke arbeider Article 52. L'employeur tient, pour chaque ouvrier
die valt onder de toepassing van een flexibele concerné par l'application d'un régime de travail
arbeidsregeling, georganiseerd overeenkomstig de flexible, organisé conformément aux dispositions
bepalingen van hoofdstukken 4 en 5 van deze des chapitres 4 et 5 de cette convention, un état
overeenkomst, een maandelijkse prestatiestaat bij mensuel des prestations comportant notamment
die de volgende vermeldingen bevat: les mentions suivantes:
• de identiteit van de werkgever; • l'identité de l'employeur;
• de identiteit van de werknemer; • l'identité du travailleur;
• het aantal tijdens de maand gepresteerde • le nombre d'heures complémentaires prestées
bijkomende uren; au cours du mois;
• het aantal tijdens de maand ingehaalde • le nombre d'heures complémentaires
bijkomende uren; récupérées au cours du mois;
• het saldo in te halen bijkomende uren; • le solde d'heures complémentaires à
récupérer;
• de data van de tijdens de maand toegekende • la date des jours de repos compensatoire
rustdagen; octroyés au cours du mois;
• de omstandigheden die de toekenning van de • les circonstances qui ont justifié l'octroi du
rustdagen rechtvaardigen. repos compensatoire.
Hoofdstuk 7 - Andere arbeidsregelingen Chapitre 7 - Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### fps-employment-posting-sheet-pc124-en p-d73ecbc01be3663b81e7fd2f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 55. § 1. In derogation of the Article 4 of the Act of 6 April 1960 on the execution of building
activities, the limits for the beginning and end of the working day for companies, is set at 6 a.m. and 7
p.m.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-400a0cb66fe00d45f17edb6b (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 30 juli 1979 betreffende de preventie van brand en ontploffing en betreffende de verplichte verzekering van de burgerrechtelijke aansprakelijkheid in dergelijke gevallen, inzonderheid artikel 2, gewijzigd bij de wet van 22 mei 1990;
Gelet op het advies van de Hoge Raad voor beveiliging tegen brand en ontploffing;
Gelet op het advies van de commissie van de Europese Gemeenschappen, Gelet op het advies van de Raad van State;
Op de voordracht van onze Minister van Binnenlandse Zaken en gelet op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### fire-safety-royal-decree-1994 p-240617aadb0ccaaf0330855a (cited by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Wijziging(en)
Koninklijk Besluit van 20-05-2022 gepubliceerd op 23-06-2022
Gewijzigde artikelen :
6/1; N1; N2/1; N3/1; N4/1; N5/1; N6/1; N7/1
Koninklijk Besluit van 07-12-2016 gepubliceerd op 18-01-2017
Gewijzigde artikelen :
OPSCHRIFT; 2; 3; 6/1; 6/2; 6/3; N1; N2; N2/1; N3; N3/1; N4; N4/1; N5; N6; N7
Koninklijk Besluit van 12-07-2012 gepubliceerd op 21-09-2012
Gewijzigde artikelen :
N1; N2; 2/1; N3; N3/1; N4; N4/1; N5/1; N7; 6/1-6/3
Koninklijk Besluit van 01-03-2009 gepubliceerd op 15-07-2009
Gewijzigde artikelen :
N1; N6; .N2; N3; N4
Koninklijk Besluit van 18-09-2008 gepubliceerd op 16-10-2008
Gewijzigde artikelen :
4; 5
Koninklijk Besluit van 13-06-2007 gepubliceerd op 18-07-2007
Gewijzigd artikel :N1
Koninklijk Besluit van 04-04-2003 gepubliceerd op 05-05-2003
Gewijzigde artikelen :
```

### fire-safety-royal-decree-1994 p-f781f2c1255fa7c660f0cb12 (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
1; N1-N5
Koninklijk Besluit van 19-12-1997 gepubliceerd op 30-12-1997
Gewijzigde artikelen :
N1-N1-N5; 6
Koninklijk Besluit van 18-12-1996 gepubliceerd op 31-12-1996
Gewijzigde artikelen :
5; 6; N1-N4
Koninklijk Besluit van 04-04-1996 gepubliceerd op 20-04-1996
Gewijzigd artikel :6
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-65be8da58539d925c087afa5 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2cd168a9ad67dfcab2a86e66 (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-050a842087e43cbb06d6452f (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
Art. 5.6.1.2.5. §1. De opslag in houders geplaatst in een groeve is alleen toegelaten in:
1° enkel- of dubbelwandige metalen houders die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
2° houders uit gewapende thermohardende kunststoffen die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders; dit opslagsysteem wordt aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder; een kopie van het attest wordt door de exploitant bezorgd aan de afdeling ,bevoegd voor milieuvergunningen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f280fb4d0c2a0a490092ba05 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van brandbare vloeistoffen die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen. Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-76a189a7ea55a8a707e66af4 (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
Art. 5.6.1.2.4. §1. De opslag in rechtstreeks in de grond ingegraven houders is alleen toegelaten in:
1° dubbelwandige metalen houders die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
2° houders uit gewapende thermo-hardende kunststoffen die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders;
dit opslagsysteem moet worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder een kopie van het attest wordt door de exploitant bezorgd aan de afdeling, bevoegd voor milieuvergunningen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-4ef94ef389cc89b567207e52 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
Het lekdetectiesysteem voor nieuwe houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-2e584c8f6807a73fc5e47f1c (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART 7. (vanaf 2025-01-01)
In artikel 5.6.1.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:
“§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”.
```

