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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 24b6e76e8961b4a77335539d2386f88c3a6c980c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 24b6e76e8961b4a77335539d2386f88c3a6c980c"
 }
]
```

## lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0

- inputSha256: `079fb142e6e6872363c33ab24eebb79149bd9b929e1dcdf93007124ac9cb3ff4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (context), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-41d5cd105eab683934d4584f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-c3caa1966e48806e0a86b8e5 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e27a1baea33d263acc13a19e (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph, 5° (storage of flammable liquids, section 5.6.1, version from 1 January 2025): every tank has a means of level measurement, a system that annex 5.17.7 treats as separate from and independent of the overfill system","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-c3caa1966e48806e0a86b8e5","versionStart":"2025-01-01","quote":"In artikel 5.6.1.1.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:\n1° punt 4° wordt vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-c3caa1966e48806e0a86b8e5","versionStart":"2025-01-01","quote":"2° punt 6° wordt vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-c3caa1966e48806e0a86b8e5","versionStart":"2025-01-01","quote":"3° punt 8° wordt vervangen door wat volgt:"},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-c3caa1966e48806e0a86b8e5","versionStart":"2025-01-01","quote":"4° er worden een tweede en een derde lid toegevoegd, die luiden als volgt:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"Not named: 5° is worded in the passive and requires a means of level measurement at every tank ('elke houder').","evidenceIds":["e2"]},"action":{"text":"Provides every tank with a means of level measurement (peilmeting); annex 5.17.7, point 1, says that an overfill system and a level measurement are two separate, independent systems, so an overfill system under 4° does not take its place.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The article introduces its rules as applying to the filling of fixed tanks and tank vehicles ('Met betrekking tot het vullen van de vaste houders en tankwagens'); whether 'elke houder' in 5° reaches beyond the fixed tanks is not settled by the text and not concluded here.","evidenceIds":["e1","e2"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for the regular short-term storage of such liquids remain subject to it.","evidenceIds":["e6","e7"]},{"text":"Existing tanks (arts. 5.6.1.2.11, § 1 and 5.6.1.3.17, § 1) are outside the distance and prohibition rules and the section's provisions on the construction and installation of the tanks, the associated pipes and the filling point (art. 5.6.1.2.11, § 2 for underground tanks; art. 5.6.1.3.17, § 2 for above-ground tanks; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a). For tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date, the distance and prohibition rules, the separation distances and the section's provisions on the construction and installation of the tanks, the associated pipes, the filling point and the filling place (above-ground also the bund) do not apply (art. 5.6.1.2.12, § 1; art. 5.6.1.3.18, § 1; see lk-83637f00-8b4d-4643-96f6-e080808f3ffc). Whether the means of level measurement of 5° is such a construction or installation provision is not settled by the text and is not concluded here.","evidenceIds":["e12","e13","e14","e15"]}],"timing":[{"text":"Article version from 1 January 2025. Art. 4 of the Flemish Government decree of 6 September 2024, which produced that version, replaced 4°, 6° and 8° and added the second and third subparagraphs; it did not amend 5°, and none of the transitions for overfill systems or alarm whistles concerns 5°. When 5° got its present wording was not traced.","evidenceIds":["e1","e8","e9","e10","e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Annex 5.17.7 was read for its heading, point 1, point 2.1 and point 2.6. Point 1 also says that before filling begins the maximum quantity that may be added is determined with a suitable level-measurement system and any gauge table, so that the liquid level is available at the filling zone, and point 2.1 says that for long-distance filling the level-measurement system has a means to stop the filling in time; those annex rules are not stated here, and the text read does not define a 'mogelijkheid tot peilmeting'.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, 5° lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): split from lk-57e864a3-be7a-4044-aa87-54c59134ef8f, which a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281) found joined two independently amendable duties: 4° (overfill system at fixed tanks, with its transitions) and 5° (level measurement at every tank); annex 5.17.7, point 1, calls an overfill system and a level measurement two separate, independent systems, and art. 4, 1°, of the Flemish Government decree of 6 September 2024 replaced 4° alone. This record states 5°; the overfill system of 4° with its transitions is lk-c61cd07c-62a8-46c8-8e48-04e1db30260f. Quotations re-checked against the archived VLAREM II text and the archived Codex text of the decree of 6 September 2024; its Gazette text was not read.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-b): added the existing-tank regimes of arts. 5.6.1.2.11, § 2 and 5.6.1.3.17, § 2 and the 1 June 2015 regimes of arts. 5.6.1.2.12, § 1 and 5.6.1.3.18, § 1 as an exception whose reach over 5° is not concluded, quoted from the archived VLAREM II text. Arts. 5.6.1.2.12, § 6 and 5.6.1.3.18, § 7 (stores formerly permitted under rubric 17.2 or 17.3) were not analysed for 5°.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-57e864a3-be7a-4044-aa87-54c59134ef8f","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.6.1.1.10, first subparagraph, 5° (level measurement at every tank)."}]}
```

## lk-a82406f5-aa48-4379-88ec-e36d3868d06c

- inputSha256: `feee99a8ca4ffa9426a576f5691c4243942b872b04a7069b6894d5cb47422669`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-e95567ec149b991924f409be (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-463649a910e40f0a14e5afb9 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-282d3c3c88d03d495aee7d84 (context), flemish-permit-free-acts-decree-2010-07-16/p-02e7896b6eaeed592ba5f2ea (context), flemish-permit-free-acts-decree-2010-07-16/p-6fa19445bfbc2db0c1c94161 (cited), flemish-permit-free-acts-decree-2010-07-16/p-e419a703d7502fac7bf3f467 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-843db9a9f04808a8dd3f3ddd (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-6d4506c96078286c80dbd935 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-7e9ac2d1213657f8c4658285 (context), flemish-permit-free-acts-decree-2010-07-16/p-832f8972fd17603d4384827f (context), flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (cited), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-3ed1688913413cfa1fa78232 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c9968c75ba111659ed6f9696 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-d51a15c634746628db05d0e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a82406f5-aa48-4379-88ec-e36d3868d06c","kind":"exception","title":"Permit-free acts decree art. 12.4, first paragraph (Codex Vlaanderen version from 1 March 2026): no environmental permit for urban-development acts is needed for placing communication cables, pipes and related appurtenances such as junction boxes on the outside of existing buildings, in the colour of the façade or in a neutral, unobtrusive colour, if the installation does not rise above the building or construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-463649a910e40f0a14e5afb9","versionId":"1539395","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"(1)<Ingevoegd bij BVR 2016-07-15/42, art. 31, 008; Inwerkingtreding : 29-09-2016>"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"Art. 12.4.[1 Een [2 ...]2 omgevingsvergunning"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"(2)<BVR 2018-09-28/07, art. 26, 012; Inwerkingtreding : 22-11-2018>"},{"id":"e5","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-6d4506c96078286c80dbd935","versionId":"1299032","versionStart":"2016-09-29","quote":"\"Art. 12.4. Een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"HOOFDSTUK 12. - Telecommunicatie"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-c9968c75ba111659ed6f9696","versionId":"1539350","versionStart":"2026-03-01","quote":"Aan artikel 12.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt een derde lid toegevoegd, dat luidt als volgt:"}],"actor":{"text":"Anyone placing the listed cables, pipes or appurtenances on the outside of an existing building, for example an installer or contractor; the item is not limited to telecom operators.","evidenceIds":["e1"]},"action":{"text":"May place communication cables, pipes and related appurtenances such as junction boxes on the outside of existing buildings without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1"]},"conditions":[{"text":"In the colour of the façade or in a neutral, unobtrusive colour, and the installation does not rise above the building or construction.","evidenceIds":["e1"]},{"text":"Art. 12.4 sits in chapter 12 'Telecommunicatie' of the decree. The text does not say whether 'leidingen' covers only telecommunication conduits or also other pipes; this record does not settle that point.","evidenceIds":["e1","e6"]}],"timing":[{"text":"The paragraph was inserted from 29 September 2016 by art. 31 of the Flemish Government decree of 15 July 2016 (Justel note 1), reading 'Een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig ...', and amended from 22 November 2018 by the Flemish Government decree of 28 September 2018, art. 26 (Justel note 2), which removed words after 'Een' (shown as '[2 ...]2'). Comparing the 2016 insertion with the current text shows that the removed words are 'stedenbouwkundige vergunning of'; the current wording dates from 22 November 2018. The text of the 2018 decree itself was not read. Art. 23 of the Flemish Government decree of 6 February 2026 (in force 1 March 2026, Justel note 3) added a third paragraph to art. 12.4 and did not change the first.","evidenceIds":["e2","e3","e4","e5","e7","e8"]}],"limitations":["Codex Vlaanderen consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…), compared with the archived Justel consolidation (flemish-permit-free-acts-decree-2010-07-16, text updates up to 26 November 2026, SHA-256 6a35a78a…). Codex Vlaanderen shows art. 12.4 in a single version from 1 March 2026; the paragraph quoted reads the same in the Justel consolidation. That date comes from art. 23 of the Flemish Government decree of 6 February 2026, which added a third paragraph (fibre-optic networks) to art. 12.4 (Justel note 3, in force 1 March 2026; archived Codex text of that decree); the first paragraph carries only Justel markers 1 and 2. Changes after the archived consolidations are not known; the Official Gazette texts were not read.","Road-manager permission, GIPOD coordination and the KLIP cable-and-pipe information duty are separate rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify. Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a) noted that the Justel text of the first paragraph also carries amendment marker 2 (BVR 2018-09-28/07, art. 26, in force 22 November 2018); added that amendment to the timing with quotations from the archived Justel consolidation.","LR5 improvement 2026-12-23: split from the compound record lk-f2644987-b68c-4ce4-8c21-9baede56723d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined the three independently amendable exemptions of art. 12.4; this record states the first paragraph. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): after the blind Opus final reviews of package lp-916572c054756b06fc397281 (claude-w25-rev-b: the removed words can be read from the 2016 insertion; claude-w25-rev-a: chapter context), the timing now names the words removed in 2018 by comparing art. 31 of the decree of 15 July 2016 (archived Codex text) with the current text, and a condition states that art. 12.4 is in chapter 12 'Telecommunicatie' without settling the reach of 'leidingen'. The report to the Government on the 2016 decree, which is not binding, describes the item as 'elektronische communicatiekabels, leidingen en bijhorende aansluitdozen'.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the currency limitation and the timing now state that the 1 March 2026 version of art. 12.4 results from the third paragraph added by art. 23 of the decree of 6 February 2026, which left the first paragraph unchanged (archived Justel and Codex texts); the companion proposition on arts. 1.2 to 1.6 is named by ID, as in the other records of this decree.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2644987-b68c-4ce4-8c21-9baede56723d","evidenceIds":["e1"],"note":"Atomic successor: art. 12.4, first paragraph (cables, pipes and junction boxes on the outside of existing buildings)."}]}
```

## lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca

- inputSha256: `2ab7256ab98a23ddb1da338959607eb524bc34c8fe5bacaf9f3aa1fbdce9014f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (cited), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (cited), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context), flemish-vlarem-ii-1995/p-88e819f3bbeb143290e03574 (cited), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (cited), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (cited), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (cited), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca","kind":"obligation","title":"VLAREM II arts. 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2 (underground tanks for dangerous liquids, rubric 17, buried directly or placed in a pit, versions from 1 January 2025): every tank other than an existing tank (art. 5.17.4.2.11) or a tank first classified in rubric 17.2 or 17.3 on 1 June 2015 (art. 5.17.4.2.12 § 1, or, for conditions that became stricter on 1 June 2015, a tank permitted before that date under the former rubric 17.2 or 17.3, § 6) has a permanent leak-detection system, for tanks buried directly meeting annex 5.17.3, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 5,000 l, or below 10,000 l for tanks storing group 2 dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50f8fa1db5cb2a9814d9ebf9","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-88e819f3bbeb143290e03574","quote":"Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f49ea190a66ab053235f03ab","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c1a2b01b90144ea99275acf","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58f77494570b7ecff5f758a6","versionStart":"2025-01-01","quote":"§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58f77494570b7ecff5f758a6","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."}],"actor":{"text":"Operator of a classified underground tank for dangerous liquids (section 5.17.4, rubric 17), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e5","e6","e7","e8","e9"]},"action":{"text":"Equips every such tank with a permanent leak-detection system; art. 5.17.4.2.4 § 2 (tanks buried directly) adds that the system meets the corresponding provisions of annex 5.17.3.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"A tank that replaces an existing tank meets all rules of the decree apart from the separation distances (art. 5.17.4.2.11 § 7), and a tank that replaces a tank first classified on 1 June 2015 meets all rules of the chapter apart from the distance and prohibition rules and the separation distances (art. 5.17.4.2.12 § 4); the existing-tank and 1 June 2015 regimes stated under the exceptions therefore do not carry over to the replacement tank.","evidenceIds":["e24","e25"]}],"exceptions":[{"text":"No obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 5,000 l, or below 10,000 l if the tank is meant for group 2 dangerous liquids; the conditions are cumulative.","evidenceIds":["e2","e5"]},{"text":"Existing tanks (art. 5.17.4.2.11 §§ 1 and 2, which include gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995; definition in lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) are outside the distance and prohibition rules and the provisions of the section on the construction and installation of tanks, their pipes and the filling point (§ 3; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a). They had to be fitted with a leak-detection system meeting annex 5.17.3 by the dates of the § 5 table, and need none for group 2 liquids inside a water-catchment area or protection zone below 5,000 l, nor outside such a zone below 5,000 l for group 1 or below 10,000 l for group 2, whatever the tank material (§ 6; see lk-da869569-47a9-4349-a4ba-d0e85838fd20). § 6 names no exemption for group 3 liquids.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Underground tanks of dangerous substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date are likewise outside those construction and installation provisions (art. 5.17.4.2.12 § 1). They had to be fitted with a leak-detection system meeting annex 5.17.3 by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside (§ 2), and need none for group 2 liquids inside such a zone below 5,000 l, nor outside below 5,000 l for group 1 or below 10,000 l for group 2 (§ 3; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e16","e17","e18","e19","e20","e21"]},{"text":"Underground tanks whose storage of dangerous products was permitted on 1 June 2015, or for which a permit application or notification of a minor change was filed before that date, under rubric 17.2 or 17.3 as it applied before 1 June 2015, and which from 1 June 2015 are classified in the amended rubrics 17.2 or 17.3 and subject to stricter conditions, get, as regards the stricter conditions and without prejudice to special permit conditions, the same transitional provisions as the tanks of § 1 (art. 5.17.4.2.12, § 6). Whether the leak-detection duty is such a stricter condition for a given tank depends on the rules that applied to it before 1 June 2015, which were not read; it is not concluded here.","evidenceIds":["e16","e26"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to these rules (art. 5.17.4.1.2 § 2: 'niet onderworpen aan de voorschriften van dit reglement'); stores in ports, along quays or in railway yards meant for the regular short-term storage of such products remain subject to the decree.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e4","e2","e5"]}],"quantities":[{"text":"Exemption thresholds: individual water capacity below 5,000 l, or below 10,000 l for tanks for group 2 dangerous liquids.","evidenceIds":["e2","e5"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.17.4.2.4 and 5.17.4.2.5 in their versions from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions. Groups 1 to 3 of dangerous liquids are defined in art. 1.1.2, not re-read here.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection rules (arts. 5.17.4.2.11 §§ 3, 5 and 6 and 5.17.4.2.12 §§ 1 to 3, stated under the exceptions; the exemptions are also lk-da869569-47a9-4349-a4ba-d0e85838fd20). The articles do not say in so many words whether art. 5.17.4.2.4 § 2 or 5.17.4.2.5 § 2 is a construction and installation provision; this record bounds itself to the other tanks and does not settle that point. Art. 5.17.4.2.12 § 6 is stated under the exceptions; which conditions became stricter for a given tank on 1 June 2015 was not analysed. What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3, not re-read here.","Only art. 5.17.4.2.4 § 2 itself names annex 5.17.3. For art. 5.17.4.2.5 § 2 the link to that annex follows from art. 5.17.4.1.21 (lk-6d258f4b-b7e6-4925-95f5-657e17456385), under which leak-detection systems are made and checked according to annex 5.17.3. The flammable-liquid counterpart (section 5.6.1) is lk-e8b5c100-683b-446a-96e5-0cafce1af367.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1897df65-3477-4f58-8505-ffa5150911d7, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the section 5.17.4 paragraphs only. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): bounded the title to tanks that are neither existing tanks nor tanks first classified on 1 June 2015 and added the leak-detection regimes of arts. 5.17.4.2.11 §§ 3, 5 and 6 and 5.17.4.2.12 §§ 1 to 3 as exceptions, naming lk-da869569-47a9-4349-a4ba-d0e85838fd20 and lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, as blind Opus initial reviews (claude-w25-rev-a and -b) asked; quotations re-checked against the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281), added the art. 5.17.4.1.2 § 2 exclusion of short-term storage linked to transport and the replacement-tank rules of arts. 5.17.4.2.11 § 7 and 5.17.4.2.12 § 4, quoted from the archived VLAREM II text; § 7 refers to 'dit besluit' and § 4 to 'dit hoofdstuk'. The two parallel paragraphs (arts. 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2) stay in one record because their duty and exemption are worded identically; only the first names annex 5.17.3.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): added art. 5.17.4.2.12, § 6 (tanks permitted before 1 June 2015 under the former rubric 17.2 or 17.3 get the § 1 transitional provisions for the stricter conditions) to the title and the exceptions, quoted from the archived VLAREM II text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1897df65-3477-4f58-8505-ffa5150911d7","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-c61cd07c-62a8-46c8-8e48-04e1db30260f

- inputSha256: `3e0db05b6ac2f21a0554d403e6411deea742c443d88798c128701358e951f6e1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (context), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-41d5cd105eab683934d4584f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-c3caa1966e48806e0a86b8e5 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e27a1baea33d263acc13a19e (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (cited), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c61cd07c-62a8-46c8-8e48-04e1db30260f","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph, 4° (storage of flammable liquids, section 5.6.1, version from 1 January 2025): fixed tanks have an overfill system under annex 5.17.7, either an overfill warning with an audible signal at 95% filling that the supplier can hear or an overfill protection that cuts off supply at no more than 98%, with an alarm whistle alone sufficing until 31 December 2027 for a tank placed before 1 January 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e12","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-c3caa1966e48806e0a86b8e5","versionStart":"2025-01-01","quote":"In artikel 5.6.1.1.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:\n1° punt 4° wordt vervangen door wat volgt:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000\nBrandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:\n1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;"}],"actor":{"text":"Not named: 4° is worded in the passive; the overfill system is required at fixed tanks ('bij de vaste houders').","evidenceIds":["e2"]},"action":{"text":"Provides fixed tanks with one of the two overfill systems of annex 5.17.7.","evidenceIds":["e2"]},"conditions":[{"text":"Overfill warning system: audible signal as soon as the tank is 95% full, audible for the supplier, mechanical or electronic; or overfill protection system: automatic shut-off of supply as soon as the tank is at most 98% full, mechanical or electronic.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"A tank placed before 1 January 2025 with only an alarm whistle as warning system meets 4° until 31 December 2027 inclusive.","evidenceIds":["e2"]},{"text":"Annex 5.17.7 (version from 1 January 2025), point 2.6, applies the annex to overfill systems built from 1 January 2025; unless provided otherwise, overfill systems built before 1 January 2025 comply with annex 5.17.7 as it applied before 1 January 2025. That earlier annex text was not read. The annex record is lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830.","evidenceIds":["e5","e6","e7"]},{"text":"Point 2.6 of annex 5.17.7 also lets tanks built ('gebouwd') before 1 January 2025 with only an alarm whistle continue to be used until 31 December 2027, the whistle being replaced by an annex-compliant overfill system by 1 January 2028; art. 5.6.1.1.10, 4°, a) words the same transition for a tank placed ('geplaatst') before 1 January 2025. The difference between built and placed is not resolved here.","evidenceIds":["e2","e8"]},{"text":"By derogation, point 2.6 lets private fuel-oil tanks ('particuliere stookolietanks') under 5,000 kg built before 1 January 2025 keep using only an alarm whistle until 31 December 2035. The text read does not define 'particuliere stookolietanks'. Chapter 6.5 governs private storage installations whose fuel-oil tank holds less than 5,000 kg and which serve the heating of a property used mainly as a dwelling (art. 6.5.1.1), and art. 6.5.1.3 lets such a tank placed before 1 January 2025 with only an alarm whistle suffice until 31 December 2035 (see lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee). Whether the annex derogation can reach a tank of a store under section 5.6.1 (rubric 6.4) is not concluded here.","evidenceIds":["e9","e20","e21"]},{"text":"Underground tanks: existing tanks (art. 5.6.1.2.11, § 1) are outside the distance and prohibition rules and the section's provisions on the construction and installation of the tanks, the associated pipes and the filling point (§ 2; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a), but, without prejudice to special conditions in the environmental permit, had to be fitted with an overfill warning or overfill protection system meeting annex 5.17.7 by 1 August 1998 (classes 1 and 2) or 1 August 1999 (class 3) inside a water-catchment area or protection zone and by 1 August 2000 or 1 August 2001 outside (§ 4, 1°; see lk-b380981e-24ca-42cd-a683-95e77faaf170). Tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date are outside the same provisions and those on the filling place (art. 5.6.1.2.12, § 1) and had to be fitted with such a system by 1 June 2016 inside such a zone and by 1 June 2018 outside (§ 2, 1°; see lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca). How those dated duties relate to 4° and its alarm-whistle transition is not concluded here.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Above-ground tanks: the distance and prohibition rules and the section's provisions on the construction and installation of the tanks, the associated pipes and the filling point do not apply to existing tanks (art. 5.6.1.3.17, § 2), and for tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date neither do the separation distances and the provisions on the bund and the filling place (art. 5.6.1.3.18, § 1; see lk-83637f00-8b4d-4643-96f6-e080808f3ffc). Whether the overfill system of 4° is such a construction or installation provision is not settled by the text and is not concluded here.","evidenceIds":["e18","e19"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for the regular short-term storage of such liquids remain subject to it.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2027; article version from 1 January 2025, in which 4° was replaced by art. 4, 1°, of the Flemish Government decree of 6 September 2024.","evidenceIds":["e1","e2","e12"]}],"quantities":[{"text":"Audible warning at 95% filling; automatic shut-off at a maximum of 98%.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Annex 5.17.7 was read only for its heading, point 2.6 (transitional provisions and exceptions) and, for the split, the sentence of point 1 that separates the overfill system from the level measurement; its technical requirements are stated in lk-78fc8a2f-1e75-4a4d-801e-4c57e563e830. Annex 5.17.2 was not read.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, 5° lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): split from lk-57e864a3-be7a-4044-aa87-54c59134ef8f, which a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281) found joined two independently amendable duties: 4° (overfill system at fixed tanks, with its transitions) and 5° (level measurement at every tank); annex 5.17.7, point 1, calls an overfill system and a level measurement two separate, independent systems, and art. 4, 1°, of the Flemish Government decree of 6 September 2024 replaced 4° alone. This record states 4° with its transitions and exceptions; the level measurement of 5° is lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0. Quotations re-checked against the archived VLAREM II text and the archived Codex text of the decree of 6 September 2024; its Gazette text was not read.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a and claude-w25-rev-b): added the underground existing-tank and 1 June 2015 regimes with their overfill-system deadlines (arts. 5.6.1.2.11, §§ 2 and 4, 1°, and 5.6.1.2.12, §§ 1 and 2, 1°) and the above-ground exemptions of arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1, without concluding their effect on 4°; the private fuel-oil derogation of annex 5.17.7, point 2.6 now names the chapter 6.5 regime (arts. 6.5.1.1 and 6.5.1.3). Quotations from the archived VLAREM II text. Arts. 5.6.1.2.12, § 6 and 5.6.1.3.18, § 7 were not analysed for 4°.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-57e864a3-be7a-4044-aa87-54c59134ef8f","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.6.1.1.10, first subparagraph, 4° (overfill system at fixed tanks)."}]}
```

## lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04

- inputSha256: `3eb1b5e2f134c9e7877683778a265bcd03bd90de0da48656b67f9ae4b42a85dc`
- dependencyDigests: `{"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9": "25073380545984b66d1833d58cd223529f9372955bf5ddbf5af868551e265c63", "lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a": "c976c0705e4c23e39cc9f3d14fa45def5bb197faa5f327c03a7e56ce2cabd9ac", "lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "cbdaf67b2a5360edec5d3bc1f16a57fa5ef48e676425f152f362b117a0bcf308"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2, 3.2.1 and 3.4 (hydrocarbon separators, version from 1 January 2025; binding through art. 4.2.3bis.5 for every hydrocarbon separator imposed in the environmental permit and, taking the annex into account, through art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, at tank loading areas): without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon (KWS) separator is required to prevent the discharge of hydrocarbon-polluted rainwater, with a coalescence filter or equivalent system when it discharges to surface water; it meets the applicable European standards, including on nominal size and inspections, only CE-marked separators are allowed, and a correct calculation of its nominal size and class is available before installation; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd."}],"actor":{"text":"Operator of a classified installation or activity whose environmental permit imposes a hydrocarbon separator (art. 4.2.3bis.1 and 4.2.3bis.5), whether or not it serves a tank installation; and operator of a classified store of flammable liquids (art. 5.6.1.1.10) or dangerous liquids (art. 5.17.4.1.16) whose loading-area collection system is set up taking annex 5.17.7 into account. The annex point is worded in the passive and names no addressee.","evidenceIds":["e3","e12","e13","e14","e16"]},"action":{"text":"Uses a CE-marked hydrocarbon separator meeting the applicable European standards, with a coalescence filter or equivalent for discharge to surface water, and has a correct calculation of its nominal size and class available before installation.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Either the hydrocarbon separator is imposed as a condition in the environmental permit for the classified installation or activity (art. 4.2.3bis.1), and art. 4.2.3bis.5 (from 1 January 2025) then requires it to meet annex 5.17.7; or it forms part of the collection system of a tanker standing place or filling zone that the operator of a store of flammable or dangerous liquids sets up taking annex 5.17.7 into account (art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, g).","evidenceIds":["e12","e13","e14","e16"]},{"text":"A hydrocarbon separator is required to prevent the discharge of rainwater polluted with hydrocarbons. Point 3.1 of the annex states that rainwater falling on the liquid-tight floors of loading areas is led through a hydrocarbon separator or another suitable collection system and discharged in a controlled way (stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9); this record does not conclude when another collection system suffices instead of a separator.","evidenceIds":["e3","e18"]},{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The separator meets the applicable European standards, among others on nominal size and inspections; only separators with CE marking are allowed.","evidenceIds":["e4"]},{"text":"A correct calculation of the nominal size and class of the separator is available before its installation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]},{"text":"The loading-area route does not apply to stores intended only for heating buildings, to class 3 stores of flammable liquids (art. 5.6.1.1.10, third subparagraph) or to class 3 stores of group 2 dangerous liquids (art. 5.17.4.1.16, third subparagraph): those articles state that the first subparagraph, 6°, does not apply to them. These exclusions concern only that 6°; art. 4.2.3bis contains no such exclusion, so a separator imposed in the permit remains bound through art. 4.2.3bis.5.","evidenceIds":["e15","e17"]},{"text":"In derogation from the first subparagraph, 6°, of art. 5.6.1.1.10 and of art. 5.17.4.1.16, the environmental permit may allow equivalent provisions or measures.","evidenceIds":["e15","e17"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis.1 to 4.2.3bis.5 were read in the archived Codex text for the LR5 improvement of 2026-12-24 (arts. 4.2.3bis.1-4 are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2); annex 5.3.2 points 52-53 were not read. The further exceptions and transitional rules of art. 5.6.1.1.10 and 5.17.4.1.16 for the loading areas are stated in lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a and lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the requirement for and design of the separator (points 3.2 and 3.2.1) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-93f5ff574fb315b42e1c4ec3) found the scope too narrow and, for heating-only and class 3 stores, too broad, the actor, title and conditions now name the two linking routes (art. 4.2.3bis.1 and 4.2.3bis.5 for permit-imposed separators; art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, for tank loading areas), and the exclusions and permit-equivalent derogation of the loading-area route were added with quotations from the archived Codex text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281)): point 3.3 of annex 5.17.7 ('Andere opvangsystemen') says that hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water, and that alternatives for collection are then provided; that limit on when a separator is the suitable system is stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9, not here.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the condition on the separator requirement now names the point 3.1 alternative of another suitable collection system for rainwater on liquid-tight floors, quoted from the archived VLAREM II text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: separator requirement, standards, CE marking and sizing (points 3.2 and 3.2.1)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e2","e12"],"note":"Point 3.2 applies 'met behoud van' art. 4.2.3bis, and art. 4.2.3bis.5 makes the permit-imposed separator of art. 4.2.3bis.1, stated in the target, meet annex 5.17.7."},{"type":"DEPENDS_ON","target":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","evidenceIds":["e14","e15"],"note":"Art. 5.6.1.1.10, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."},{"type":"DEPENDS_ON","target":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","evidenceIds":["e16","e17"],"note":"Art. 5.17.4.1.16, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."}]}
```

## lk-e8b5c100-683b-446a-96e5-0cafce1af367

- inputSha256: `213d38223fbda95409ec40bd8b81ec9650c0a0e8025d1b816fe8c25a13b65b57`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (cited), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (cited), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (context), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (cited), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (cited), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (cited), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (cited), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8b5c100-683b-446a-96e5-0cafce1af367","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 § 2 and 5.6.1.2.5 § 2 (underground tanks for flammable liquids, rubric 6.4, buried directly or placed in a pit, versions from 1 January 2025): every tank other than an existing tank (art. 5.6.1.2.11) or a tank first classified in rubric 6.4 on 1 June 2015 (art. 5.6.1.2.12 § 1, or, for conditions that became stricter on 1 June 2015, a tank permitted before that date under the former rubric 17.2 or 17.3 and classified in rubric 6.4 from then, § 6) has a permanent leak-detection system, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71137739682a5404e5cde1e2","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8687630e38d85738c443e568","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3fd8573a377fb5130632281","quote":"Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cf67269a1f3f87ae385c2d6","versionStart":"2025-01-01","quote":"§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cf67269a1f3f87ae385c2d6","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."}],"actor":{"text":"Operator of a classified underground tank for flammable liquids (section 5.6.1, rubric 6.4), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e4","e5","e6","e7","e8"]},"action":{"text":"Equips every such tank with a permanent leak-detection system.","evidenceIds":["e2","e4"]},"conditions":[{"text":"A tank that replaces an existing tank meets all rules of the decree apart from the separation distances (art. 5.6.1.2.11 § 6), and a tank that replaces a tank first classified on 1 June 2015 meets all rules of the section apart from the distance and prohibition rules and the separation distances (art. 5.6.1.2.12 § 4); the existing-tank and 1 June 2015 regimes stated under the exceptions therefore do not carry over to the replacement tank.","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"No obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l; the conditions are cumulative.","evidenceIds":["e2","e4"]},{"text":"Existing tanks (art. 5.6.1.2.11 § 1; definition in lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) are outside the distance and prohibition rules and the provisions of the section on the construction and installation of tanks, their pipes and the filling point (§ 2; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a). They had to be fitted with a leak-detection system meeting annex 5.17.3 by the dates of the § 4 table, and need none inside a water-catchment area or protection zone below 5,000 l, nor outside such a zone below 10,000 l, whatever the tank material (§ 5; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"Underground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date are likewise outside those construction and installation provisions (art. 5.6.1.2.12 § 1). They had to be fitted with a leak-detection system meeting annex 5.17.3 by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside (§ 2), and need none inside such a zone below 5,000 l, nor outside below 10,000 l (§ 3; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"Underground tanks whose storage of flammable liquids was permitted on 1 June 2015, or for which a permit application or notification of a minor change was filed before that date, under rubric 17.2 or 17.3 as it applied before 1 June 2015, and which are classified in rubric 6.4 from 1 June 2015 and subject to stricter conditions from that date, get, as regards the stricter conditions and without prejudice to special permit conditions, the same transitional provisions as the tanks of § 1 (art. 5.6.1.2.12, § 6). Whether the leak-detection duty is such a stricter condition for a given tank depends on the rules that applied to it before 1 June 2015, which were not read; it is not concluded here.","evidenceIds":["e15","e25"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for the regular short-term storage of such liquids remain subject to it.","evidenceIds":["e21","e22"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e3","e2","e4"]}],"quantities":[{"text":"Exemption threshold: individual water capacity below 10,000 l.","evidenceIds":["e2","e4"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.4 and 5.6.1.2.5 in their versions from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection rules (arts. 5.6.1.2.11 §§ 2, 4 and 5 and 5.6.1.2.12 §§ 1 to 3, stated under the exceptions; the exemptions are also lk-da869569-47a9-4349-a4ba-d0e85838fd20). The articles do not say in so many words whether art. 5.6.1.2.4 § 2 or 5.6.1.2.5 § 2 is a construction and installation provision; this record bounds itself to the other tanks and does not settle that point. Art. 5.6.1.2.12 § 6 is stated under the exceptions; which conditions became stricter for a given tank on 1 June 2015 was not analysed. What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3, not re-read here.","Neither paragraph names annex 5.17.3; the link to that annex follows from art. 5.6.1.1.14 (p-c6a3338c6e1a5a4193a5d705, read as context), under which the permanent leak-detection system is made and checked according to annex 5.17.3. The dangerous-liquid counterpart (section 5.17.4) is lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1897df65-3477-4f58-8505-ffa5150911d7, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the chapter 5.6 paragraphs only. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): bounded the title to tanks that are neither existing tanks nor tanks first classified on 1 June 2015 and added the leak-detection regimes of arts. 5.6.1.2.11 §§ 2, 4 and 5 and 5.6.1.2.12 §§ 1 to 3 as exceptions, naming lk-da869569-47a9-4349-a4ba-d0e85838fd20 and lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, as blind Opus initial reviews (claude-w25-rev-a and -b) asked; quotations re-checked against the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281), added the art. 5.6.1.1.1 § 2 exclusion of short-term storage linked to transport and the replacement-tank rules of arts. 5.6.1.2.11 § 6 and 5.6.1.2.12 § 4, quoted from the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): added art. 5.6.1.2.12, § 6 (tanks permitted before 1 June 2015 under the former rubric 17.2 or 17.3 and in rubric 6.4 from then get the § 1 transitional provisions for the stricter conditions) to the title and the exceptions, quoted from the archived VLAREM II text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1897df65-3477-4f58-8505-ffa5150911d7","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-eeb5571d-c9fe-4113-a95e-64b13acde096

- inputSha256: `51494ea40680603efbcf4dcd2b06c89911e406f19b3c8ce0bc6be3b95763eda9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-4ce6a96f227813279c4c5d42 (cited), flemish-vlarem-ii-1995/p-d43225701d011130d74ead4c (cited), flemish-vlarem-ii-1995/p-8ebfced2e761c6e9bc7b8a58 (cited), flemish-vlarem-ii-1995/p-e8448aba6c102db380061212 (context), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-21738c00dcb7662a02e1193b (cited), flemish-vlarem-ii-1995/p-e1792b638f9a25af1c84645e (cited), flemish-vlarem-ii-1995/p-9a9ca853e71ca12902216ac6 (cited), flemish-vlarem-ii-1995/p-b8378bec699a701a62f7a188 (cited), flemish-vlarem-ii-1995/p-5747bc46679de8f31a8266e5 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-deb739e4b81d0eb1ef5ff88c (context), flemish-vlarem-ii-1995/p-a99c9ab1465af4273f538671 (cited), flemish-vlarem-ii-1995/p-2fef7b8a5a12d5e6c49fa4e2 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-c5f5f5ee1f4b0f3f5f81eb28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eeb5571d-c9fe-4113-a95e-64b13acde096","kind":"obligation","title":"VLAREM II art. 4.5.4.1 §§ 1 and 2 (existing class 1 or 2 installations, version from 23 February 2017), with annexes 4.5.2 and 4.5.3: when a limited acoustic study finds an excess of the guide values of annex 4.5.4, 4.5.5 and/or 2.2.2 caused by the installation, the supervisor may require a full acoustic study at the operator's cost; if the full study shows the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more, the operator must draw up and carry out a remediation plan under annex 4.5.3 at its own cost (the separate power of the permitting authority under § 3 to impose a plan for an excess below 10 dB(A) is noted, not claimed); not during the actual construction, demolition or road works (art. 4.5.1.1, § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d43225701d011130d74ead4c","versionStart":"2017-02-23","quote":"§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8378bec699a701a62f7a188","versionStart":"2017-02-23","quote":"Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1792b638f9a25af1c84645e","versionStart":"2017-02-23","quote":"Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a99c9ab1465af4273f538671","quote":"Afdeling 4.5.3. [Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2]"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a99c9ab1465af4273f538671","quote":"Afdeling 4.5.4. [Voorwaarden voor bestaande inrichtingen van klasse 1 en 2]"},{"id":"e17","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-318b775b2aa503d04fa0bc85","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:"}],"actor":{"text":"The operator of an existing classified installation of class 1 or 2 (section 4.5.4 of VLAREM II).","evidenceIds":["e3"]},"action":{"text":"Draws up and carries out, at its own cost, a remediation plan under annex 4.5.3 when a full acoustic study shows that the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more.","evidenceIds":["e3"]},"conditions":[{"text":"The full acoustic study may be required by the supervisor (toezichthouder), at the operator's cost, after a limited acoustic study finds an excess, caused by the installation, of the guide values of annex 4.5.4, 4.5.5 and/or annex 2.2.2.","evidenceIds":["e1","e2"]},{"text":"Annex 4.5.2, art. 2: the full acoustic study is carried out by an environmental expert recognised in the discipline noise and vibrations; with the consent of the Environment department competent for the environmental permit and of the department competent for environmental enforcement, and under that expert's responsibility, certain measurements may be carried out by the operator. The operator sends the study in three copies to the permitting authority, which submits it for assessment and approval to those two departments.","evidenceIds":["e6","e13","e7"]},{"text":"Annex 4.5.3, art. 1 and 2: the remediation plan is drawn up in consultation with such an expert, signed by the expert and the operator, contains a proposal for implementation deadlines, and is sent by the operator in three copies to the permitting authority, which submits it for assessment and approval to the same two departments.","evidenceIds":["e8","e11","e9","e14"]},{"text":"Section 4.5.4 is headed 'Voorwaarden voor bestaande inrichtingen van klasse 1 en 2'; section 4.5.3 covers new class 1 or 2 installations and changes to existing ones. Art. 1.1.2 (version from 12 December 2026) defines 'bestaande ingedeelde inrichting', unless the decree provides otherwise, mainly by reference to permits, applications or operation around 1 January 1993; whether that definition fixes what is 'existing' for section 4.5.4, and how a changed part is treated, is not concluded here.","evidenceIds":["e15","e16","e17"]}],"exceptions":[{"text":"Art. 4.5.1.1, § 2 (version from 26 November 2022): sections 4.5.2 to 4.5.5 apply unless this decree makes other provisions for certain categories of installations, and not during the actual construction, demolition or road works ('uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e12"]}],"timing":[{"text":"After assessment and approval, the operator starts carrying out the remediation plan immediately.","evidenceIds":["e10"]}],"quantities":[{"text":"Threshold of 10 dB(A) over the annex 4.5.4 guide value: at 10 dB(A) or more the operator must draw up and carry out a remediation plan (§ 2, the duty stated in the action). Below 10 dB(A) § 2 imposes no plan; under the separate discretionary branch of § 3, which is not a condition of the § 2 duty, the permitting authority may impose a remediation plan under annex 4.5.3, on the advice of the Environment department competent for the environmental permit (class 1) or of that department and the competent municipal environment service (class 2).","evidenceIds":["e3","e4","e5"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.4.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.5.4.1 and of annexes 4.5.2 and 4.5.3 (all from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.5.4.1 or annexes 4.5.2 and 4.5.3. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 239 (p-5d1edbf265ace02c524795bd) renames the advising division in art. 4.5.4.1 § 3 and replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 4, third paragraph, and its arts. 533 and 534 (p-c5c343945f33c9a3b43a10ec, p-fd68d876f2c4bd7be0b79790) rename the division in art. 2 of annexes 4.5.2 and 4.5.3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Force check: the later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single versions of art. 4.5.4.1 (from 23 February 2017) and art. 4.5.1.1 (from 26 November 2022), word for word identical; the Official Gazette texts were not read.","Scope: existing classified installations of class 1 or 2 only (section 4.5.4). Whether a company's yard, workshop or crushing installation is class 1 or 2 depends on the classification list (annex 1) and its permit; which works count as 'eigenlijke bouw-, sloop- of wegenwerken' is not concluded.","§ 5 of art. 4.5.4.1 (p-6944328d13c8ad2c885655ad, read) provides that, where an installation's open-air noise is incidental, fluctuating, intermittent or impulsive, the guide values of annex 4.5.5 are applied to the applicable value, which is the annex 4.5.4 guide value for the various areas. For such noise, § 5 may therefore bear on the guide value against which the 10 dB(A) threshold of § 2 is measured; annex 4.5.5 was not read and that outcome is not concluded here. Annexes 4.5.2 (p-df3169f40aa954844459463c, p-21738c00dcb7662a02e1193b) and 4.5.3 (p-e1792b638f9a25af1c84645e, p-9a9ca853e71ca12902216ac6, p-b8378bec699a701a62f7a188) were read; the minimum content of the study (art. 1 of annex 4.5.2) is not repeated here.","The indoor-noise duty of § 4 is a separate record, lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a.","For Flie: Flie may at most hold the permit, any acoustic study and a remediation-plan deadline as documents and dates the office enters; it must not assess noise compliance.","LR5 improvement 2026-12-23: split from the compound record lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) found joined the remediation-plan procedure of §§ 1 to 3 with the independent indoor-noise duty of § 4; this record states §§ 1 to 3 with annexes 4.5.2 and 4.5.3, with the scope exclusion of art. 4.5.1.1, § 2 for the actual construction, demolition or road works. Quotations re-read in the archived text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the blind Opus initial reviews of package lp-4807c80498202cf7022451e3, the discretionary § 3 branch (permitting authority may impose a plan below 10 dB(A)) was moved out of the conditions of the operator's § 2 duty into the quantities entry, labelled as a separate branch; the annex conditions now state, as annexes 4.5.2 and 4.5.3, art. 2 say, that the permitting authority submits the study and the plan for assessment and approval to the Environment department competent for the environmental permit and the department competent for environmental enforcement, and that certain measurements may be made by the operator with those departments' consent. Quotations e13 and e14 re-read in the archived text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281)): the title now names §§ 1 and 2 and notes the separate § 3 power of the permitting authority instead of stating it as part of the rule; a condition names the section headings of 4.5.3 and 4.5.4 and the art. 1.1.2 definition of 'bestaande ingedeelde inrichting', quoted from the archived texts, without concluding which installations count as existing for section 4.5.4.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the note on art. 4.5.4.1, § 5 now states what § 5 provides and that it may bear on the guide value used for the § 2 threshold, without concluding the outcome; re-read in the archived VLAREM II text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d","evidenceIds":["e1","e3","e4"],"note":"Atomic successor: art. 4.5.4.1 §§ 1-3, full acoustic study and remediation plan for existing class 1 or 2 installations."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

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

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-ff39ed8846f1a9ed094d5f6e (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0)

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

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-41d5cd105eab683934d4584f (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
Art. 4.11.4. §1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.".
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-c3caa1966e48806e0a86b8e5 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
ART 4. (vanaf 2025-01-01)
In artikel 5.6.1.1.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° punt 4° wordt vervangen door wat volgt:
“4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;”;
2° punt 6° wordt vervangen door wat volgt:
“6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;”;
3° punt 8° wordt vervangen door wat volgt:
“8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.”;
4° er worden een tweede en een derde lid toegevoegd, die luiden als volgt:
“In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e27a1baea33d263acc13a19e (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.”.
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-2a5f0c65-cc0d-4152-afd9-1f100693fab0, lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e95567ec149b991924f409be (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg of wijziging van de strikt noodzakelijke toegangen tot en opritten naar installaties van algemeen belang voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in artikel 12/1.3.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van een decentrale afvalwaterzuiveringsinstallatie door of in opdracht van de rioolbeheerder, voor de behandeling van huishoudelijk afvalwater, met een zuiveringscapaciteit tot en met 100 inwonerequivalenten en een maximale oppervlakte van 250 vierkante meter. Deze vrijstelling geldt niet in vastgestelde archeologische zones.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-463649a910e40f0a14e5afb9 (cited by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-282d3c3c88d03d495aee7d84 (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reliëfwijzigingen als aan al de volgende voorwaarden is voldaan:
1° het terrein ligt niet in een van de volgende gebieden:
a) een gebied dat ruimtelijk kwetsbaar is;
b) een gebied dat erosiegevoelig is;
c) een gebied dat aangeduid is in bijlage IV of V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° de aard van het terrein kan wijzigen, maar de functie van het terrein wijzigt niet;
3° het totale volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft;
4° de hoogte of diepte van de reliëfwijziging is op elk punt kleiner dan een halve meter;
5° de reliëfwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1° de diepte van de reliëfwijziging is op elk punt kleiner dan 70 centimeter;
2° de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.
```

### flemish-permit-free-acts-decree-2010-07-16 p-02e7896b6eaeed592ba5f2ea (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 12.3.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van allerlei installaties met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie als voldaan is aan al de volgende voorwaarden :
1° het betreft geen gebouwen of delen van gebouwen;
2° de plaatsing gebeurt op daken;
3° de hoogte van de installaties op elk punt boven de dakrand is kleiner dan de afstand tot de dakrand of tot minstens één van de in een bepaalde richting gelegen dakranden van het gebouw en de aangrenzende gebouwen;
4° de maximale hoogte van de installaties is beperkt tot vijf meter boven de dakrand van het dak waarop de installaties zich bevinden.]1
----------
(1)<BVR 2018-09-28/07, art. 25, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-6fa19445bfbc2db0c1c94161 (cited by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 12.4.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.]1
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.]3
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 31, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 26, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 12/1. [1 Diverse vrijstellingen]1
----------
(1)<BVR 2024-06-07/26, art. 19, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e419a703d7502fac7bf3f467 (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 12/1.1.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reliëfwijzigingen als aan al de volgende voorwaarden is voldaan:
1° het terrein ligt niet in [3 een van de volgende gebieden:
a) een gebied dat ruimtelijk kwetsbaar is;
b) een gebied dat erosiegevoelig is;
c) een gebied dat aangeduid is in bijlage IV of V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3;
2° [2 de aard van het terrein kan wijzigen, maar de functie van het terrein wijzigt niet;]2
3° [4 het totale volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft]4;
4° de hoogte of diepte van de reliëfwijziging is op elk punt kleiner dan een halve meter;
5° de reliëfwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.]1
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1° de diepte van de reliëfwijziging is op elk punt kleiner dan 70 centimeter;
2° de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.]4
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 32, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 27, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2022-11-25/07, art. 21, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2026-02-06/03, art. 24, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-843db9a9f04808a8dd3f3ddd (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
In artikel 12.3 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° het woord "technische" wordt telkens opgeheven;
2° tussen het woord "installatie" en de woorden "op elk punt kleiner is dan de afstand tot de dakrand" worden de woorden "boven de dakrand" ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-6d4506c96078286c80dbd935 (cited by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 februari 2015, wordt een artikel 12.4 ingevoegd, dat luidt als volgt:
"Art. 12.4. Een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-7e9ac2d1213657f8c4658285 (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 februari 2015, wordt een hoofdstuk 12/1, dat bestaat uit artikel 12/1.1, ingevoegd, dat luidt als volgt:
"Hoofdstuk 12/1. Reliëfwijzigingen.
Art. 12/1.1. Een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reliëfwijzigingen als aan al de volgende voorwaarden is voldaan:
1° het terrein ligt niet in ruimtelijk kwetsbaar, erosiegevoelig of mogelijk of effectief overstromingsgevoelig gebied;
2° de aard of functie van het terrein wijzigt niet;
3° het volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed;
4° de hoogte of diepte van de reliëfwijziging is op elk punt kleiner dan een halve meter;
5° de reliëfwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.".
```

### flemish-permit-free-acts-decree-2010-07-16 p-832f8972fd17603d4384827f (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 11.8.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :
1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;
2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;
3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (cited by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Art. 12.1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :
1° de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies. In voorkomend geval wordt de zend- en ontvangstinstallatie geplaatst achter materialen die er hetzelfde uitzien als de bestaande materialen, maar die radiogolven doorlaten;
2° [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1
3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw. De bijbehorende technische installatie wordt ondergebracht in het gebouw, ondergronds of op het dak;
4° de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;
5° de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt en de bijbehorende technische installatie ondergronds geplaatst wordt of onmiddellijk aansluit bij de pyloon [3 , met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator]3;
6° de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;
7° de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;
[1 8° [3 de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :
a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;
b) vijf kubieke meter als het hoogste punt van de hoogste antenne lager is dan 25 meter boven het maaiveld;
c) tien kubieke meter als het hoogste punt van de hoogste antenne lager is dan 35 meter boven het maaiveld;
d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1
[3 9° de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3
----------
(1)<BVR 2016-07-15/42, art. 29, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 24, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-3ed1688913413cfa1fa78232 (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
In artikel 11.7 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 7 mei 2021, 10 februari 2023 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° wordt de zinsnede “, met een maximale lengte van 5 meter en een minimale binnendiameter van 400 millimeter” vervangen door de zinsnede “, vermeld in artikel 12/1.3”;
2° er wordt een tweede lid ingevoegd, dat luidt als volgt:
”Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van een decentrale afvalwaterzuiveringsinstallatie door of in opdracht van de rioolbeheerder, voor de behandeling van huishoudelijk afvalwater, met een zuiveringscapaciteit tot en met 100 inwonerequivalenten en een maximale oppervlakte van 250 vierkante meter. Deze vrijstelling geldt niet in vastgestelde archeologische zones.”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c9968c75ba111659ed6f9696 (cited by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
Aan artikel 12.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt een derde lid toegevoegd, dat luidt als volgt:
“Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-d51a15c634746628db05d0e4 (context by lk-a82406f5-aa48-4379-88ec-e36d3868d06c)

```text
In artikel 12/1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij de besluiten van de Vlaamse Regering van 28 september 2018 en 25 november 2022, worden de volgende wijzigingen aangebracht:
1° punt 3° wordt vervangen door wat volgt:
“3° het totale volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft;”;
2° er wordt een tweede lid toegevoegd, dat luidt als volgt:
“Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1° de diepte van de reliëfwijziging is op elk punt kleiner dan 70 centimeter;
2° de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.”.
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

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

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

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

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

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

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

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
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

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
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

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-76d913b130a59cad16b0a94c (context by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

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

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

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

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-c61cd07c-62a8-46c8-8e48-04e1db30260f)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4ce6a96f227813279c4c5d42 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en).
Dit volledige akoestische onderzoek wordt uitgevoerd overeenkomstig bijlage 4.5.2 bij dit besluit en bepaalt de bijdrage van de inrichting of, in voorkomend geval, van elke inrichting tot voormelde overschrijding.
```

### flemish-vlarem-ii-1995 p-d43225701d011130d74ead4c (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-8ebfced2e761c6e9bc7b8a58 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 3. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open licht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor de inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en van de bevoegde gemeentelijke milieudienst voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-e8448aba6c102db380061212 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997.
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-21738c00dcb7662a02e1193b (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Uitvoering
Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen. Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd.
Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
BIJLAGE 4.5.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e1792b638f9a25af1c84645e (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Artikel 1. Inhoud
Een saneringsplan of ontwerp-saneringsplan bevat, naast de elementen van het in bijlage 4.5.2. bij dit besluit vermelde volledige akoestische onderzoek, een inventarisatie van de te saneren geluidsbronnen met vermelding van hun relevante geluidsvermogenniveau en hun frequentiespectrum, een beschrijving van de mogelijkheden tot verbetering van de situatie en van de maatregelen die moeten getroffen worden opdat het specifieke geluid van de betrokken inrichting de richtwaarden zo goed mogelijk zou benaderen, rekening houdend met de bepalingen van artikel 4.5.1.1.van dit besluit en met gebruik van de beste beschikbare technologie dat geen overmatig hoge kosten met zich meebrengt. Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen.
```

### flemish-vlarem-ii-1995 p-9a9ca853e71ca12902216ac6 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Redactie
Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud.
Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-b8378bec699a701a62f7a188 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 3. Uitvoering
Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan.
Het saneringsplan wordt uitgevoerd in overleg met de milieudeskundige, erkend in de discipline geluid en trillingen, bedoeld in deze bijlage.
BIJLAGE 5.2.2.13 B (vanaf 2017-02-23)
Bijlage 5.2.2.13.B. Relatie temperatuur en druk voor verzadigde stoom
De relatie tussen temperatuur- en drukcondities voor verzadigde stoom kan worden beschreven op de volgende wijze.
T = A + B/( ln(P/10) + C ) | met | T = temperatuur (K) P = druk (bar) A = 42,6776 K B = -3.892,7 K C = -9,48654
(beeld: niet opgenomen)
Dat resulteert in de volgende koppels (temperatuur - druk).
T (K) | P (MPa) | T (° C) | P (bar)
383,15 | 0,143 | 110 | 1,43
384,15 | 0,148 | 111 | 1,48
385,15 | 0,153 | 112 | 1,53
386,15 | 0,158 | 113 | 1,58
387,15 | 0,163 | 114 | 1,63
388,15 | 0,168 | 115 | 1,68
389,15 | 0,174 | 116 | 1,74
390,15 | 0,180 | 117 | 1,80
391,15 | 0,186 | 118 | 1,86
392,15 | 0,192 | 119 | 1,92
```

### flemish-vlarem-ii-1995 p-5747bc46679de8f31a8266e5 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
393,15 | 0,198 | 120 | 1,98
394,15 | 0,204 | 121 | 2,04
395,15 | 0,211 | 122 | 2,11
396,15 | 0,217 | 123 | 2,17
397,15 | 0,224 | 124 | 2,24
398,15 | 0,231 | 125 | 2,31
399,15 | 0,238 | 126 | 2,38
400,15 | 0,246 | 127 | 2,46
401,15 | 0,253 | 128 | 2,53
402,15 | 0,261 | 129 | 2,61
403,15 | 0,269 | 130 | 2,69
404,15 | 0,277 | 131 | 2,77
405,15 | 0,286 | 132 | 2,86
406,15 | 0,294 | 133 | 2,94
407,15 | 0,303 | 134 | 3,03
408,15 | 0,312 | 135 | 3,12
409,15 | 0,321 | 136 | 3,21
410,15 | 0,331 | 137 | 3,31
411,15 | 0,340 | 138 | 3,40
412,15 | 0,350 | 139 | 3,50
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-deb739e4b81d0eb1ef5ff88c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
4.4.7.2.5. (19/04/2013 - ...)
4.4.7.2.6.
4.4.7.2.6. (19/04/2013 - ...)
4.4.7.2.7.
4.4.7.2.7. (19/04/2013 - ...)
4.4.7.2.8.
4.4.7.2.8. (19/04/2013 - ...)
4.4.7.2.9.
4.4.7.2.9. (19/04/2013 - ...)
4.4.7.2.10.
4.4.7.2.10. (03/11/2026 - ...)
[Afdeling 4.4.8. Installaties met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen (ing. BVR 18 maart 2016, art. 21, I: 5 september 2016)]
4.4.8.1.
4.4.8.1. (05/09/2016 - ...)
4.4.8.2.
4.4.8.2. (05/09/2016 - ...)
4.4.8.3.
4.4.8.3. (05/09/2016 - ...)
4.4.8.4.
4.4.8.4. (01/07/2017 - ...)
```

### flemish-vlarem-ii-1995 p-a99c9ab1465af4273f538671 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
HOOFDSTUK 4.5. BEHEERSING VAN GELUIDSHINDER
Afdeling 4.5.1. Algemene bepalingen
4.5.1.1.
4.5.1.1. (26/11/2022 - ...)
Afdeling 4.5.2. [Richtwaarden voor het specifieke geluid in open lucht en binnenshuis]
4.5.2.1.
4.5.2.1. (... - ...)
4.5.2.2.
4.5.2.2. (... - ...)
Afdeling 4.5.3. [Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2]
4.5.3.1.
4.5.3.1. (04/10/2014 - ...)
Afdeling 4.5.4. [Voorwaarden voor bestaande inrichtingen van klasse 1 en 2]
4.5.4.1.
4.5.4.1. (23/02/2017 - ...)
Afdeling 4.5.5. [Voorwaarden voor inrichtingen van klasse 3]
4.5.5.1.
4.5.5.1. (31/03/2012 - ...)
[Afdeling 4.5.6. Bijzondere voorwaarden]
4.5.6.1.
```

### flemish-vlarem-ii-1995 p-2fef7b8a5a12d5e6c49fa4e2 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
4.5.6.1. (23/02/2017 - ...)
[Afdeling 4.5.7. Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen ingedeeld volgens rubriek (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)][16.3.2 van de indelingslijst (verv. BVR 24 juni 2022, art. 11, I: 26 november 2022)]
[Toepassingsgebied en algemene bepalingen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.1.
4.5.7.0.1. (26/11/2022 - ...)
4.5.7.0.2.
4.5.7.0.2. (05/09/2016 - ...)
[Voorwaarden tijdens het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.3.
4.5.7.0.3. (05/09/2016 - ...)
[Voorwaarden tijdens het manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.4.
4.5.7.0.4. (05/09/2016 - ...)
[Subafdeling 4.5.7.1. Voorwaarden voor laad- en losverrichtingen in de dagrand (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
[ Algemene bepalingen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.1.
4.5.7.1.1. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een laad- en losplaats in open lucht (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.2.
4.5.7.1.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-c5f5f5ee1f4b0f3f5f81eb28 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

