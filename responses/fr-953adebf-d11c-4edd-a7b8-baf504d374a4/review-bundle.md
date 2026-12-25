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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31

- inputSha256: `1f16bcac67109cbb9483947382b9b053d9679a83188846d661e62c2577a2a97e`
- dependencyDigests: `{}`
- passages: flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-fdfbf393a43e7a6c6593fb10 (cited), flexi-job-amendment-act-2026-06-28/p-074b14f11a9ed9ae0afb2693 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-c8b92979e91abdcd0887f4cd (cited), programme-act-2023-12-22/p-fe315faefa3700edbf2facb8 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (context), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31","kind":"financial","title":"Flexi-wage from 1 July 2026 (Act of 16 November 2015, art. 5): base wage at least equal to the CAO wage scale and a flexi-wage, without allowances under law, regulation or CAO, of at most 150 percent of the minimum base wage; a CAO can no longer set another ceiling","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst."},{"id":"e2","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2."},{"id":"e3","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988"},{"id":"e4","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is."},{"id":"e5","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302)."},{"id":"e7","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4"},{"id":"e8","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>"},{"id":"e9","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-fdfbf393a43e7a6c6593fb10","quote":"a) Paragraaf 1 wordt vervangen als volgt:"},{"id":"e10","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad"}],"actor":{"text":"Employer paying a flexi-job worker.","evidenceIds":["e1","e2"]},"action":{"text":"Pay a base wage at least equal to the hourly wage derived from the CAO wage scale for the function exercised. The flexi-wage, not counting allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 % of that minimum base wage. The earlier possibility of another ceiling by a generally binding CAO is no longer in the text.","evidenceIds":["e1","e2","e9","e11"]},"conditions":[{"text":"Where no wage scale has been set, the floor is the hourly wage derived from the guaranteed average minimum monthly income of national CAO no. 43; for workers outside the Act of 5 December 1968, the floor follows the wage scale under their statutory rules.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For activities in the hotel and catering joint committee (PC 302) the flexi-wage has its own ceiling of EUR 21 per hour, indexed, instead of 150 % of the minimum base wage; the base wage there is at least EUR 11.19 per hour, indexed from January 2024.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"The ceiling rule (art. 5, § 1, as replaced by art. 7 of the Act of 28 June 2026) applies from 1 July 2026.","evidenceIds":["e8","e9","e10"]},{"text":"The base-wage floor of § 2 was put in its present form by art. 184 of the Programme Act of 22 December 2023 from 1 January 2024. According to the Justel note under art. 194 of that Act, the Constitutional Court (judgment 8/2025) annulled that start insofar as art. 184 applied to flexi-job contracts concluded before the Act was published.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Ceiling 150 % of the minimum base wage; PC 302: ceiling EUR 21 per hour and minimum EUR 11.19 per hour (both before indexation).","evidenceIds":["e2","e5","e6"]}],"limitations":["Split on 25 December 2026 from lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9, which joined rules with different periods. This record holds the rule from 1 July 2026.","The rule from 1 January 2024 to 30 June 2026 is in lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d.","The indexed PC 302 amounts are not in an archived legal text. The PC 302 amount is outside Flie's construction scope and recorded only as an exception. Applicability to construction: on the archived texts PC 124 is within the flexi-job scope from 1 July 2026 (flexi-job-act-2015-11-16 art. 2, p-c1e140d997c865da3fc9c4f9; flexi-job-scope-royal-decree-2026-08-30 art. 1, p-00a79072881f01be5483358c, which does not exclude PC 124). Cross-check 2026-12-08: the PC 124 agreement of 15 October 2026 excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible. It denies flexi-job workers sector meal vouchers and subsistence-fund benefits (pc124-cao-2026-10-15-flexi-jobs arts. 3 to 6, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-7fba6b603f381e55e7e74f7c, p-aa28c3572e19e38f7dad0588); it sets no flexi-wage of its own. Whether that agreement has been made generally binding was not verified.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract confirms the archived art. 5 as amended from 1 July 2026: the basic wage is at least the hourly wage from the CAO or statutory wage scale for the function, or failing a scale, the hourly wage based on the guaranteed average minimum monthly income (p-3a45de8b31b14fddee31590d); the flexi-wage, excluding allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 pct. of that minimum basic wage, while allowances granted under other sources (individual agreement or company policy) count toward the ceiling, and the ceiling is checked per pay period at each payment (p-bf97967a34eb7c838903f092). It gives the PC 302 floor as EUR 11.87 per hour from 1 March 2026 and the PC 302 ceiling, including allowances, as EUR 21 per hour from 1 July 2026, both indexed, which settles the indexed PC 302 floor only as guidance; flexi holiday pay is 7.67 pct. of the flexi-wage, paid with it (p-1d76f262cc08fadc971732e4). The guidance gives no PC 124 amount; a PC 124 floor would follow from the PC 124 wage scale for the function. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, not law; chamber-doc-56-1526-001-flexi-job-bill p-56bca15d94c0116030ebdfa8, p-95b3d10a7c74936c51f2ca9c; -006-flexi-job-second-report p-a56f0d9388c45e72385b57c3): the bill's art. 7 has the content of art. 7 of the Act of 28 June 2026 (the bill wrote '150 procent', the Act '150 %'); amendment 3 to art. 7 was rejected. The memorandum confirms the later-amendment line above and gives examples of what falls outside the ceiling when granted by law, regulation or CAO: overtime pay, premiums for night work or work on public holidays, and the year-end premium. Allowances, premiums and benefits granted individually on top of the basic wage stay under the 150 pct. ceiling, and the ceiling applies in the private and the public sector. The summary describes the ceiling as applying to the basic wage within the flexi-wage, whereas the Act's wording caps the flexi-wage excluding those allowances; the Act's wording governs. No PC 124 amount is given. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 7 of the bill to be art. 7 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","Consolidated text of the Act of 16 November 2015 updated to 2 July 2026; later amendments were not checked. The Constitutional Court judgment mentioned under timing is not archived, only the Justel note.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9","evidenceIds":["e2","e9"],"note":"This record holds the rule from 1 July 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e10"],"note":"Art. 17 of the Act of 28 June 2026: in force 1 July 2026. The base-wage floor of § 2 is older (1 January 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1d432c5d-54b7-4a26-ad8e-9decc879404a

- inputSha256: `d0bfb0d19c9460e07d88df2b3f4559edb5a01711a4f946b5e68671823a9a4e75`
- dependencyDigests: `{}`
- passages: flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (cited), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (cited), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28-fr/p-fa011d5df092221a5d769d93 (context), flexi-job-amendment-act-2026-06-28-fr/p-6008674264da69b33a37f904 (cited), flexi-job-amendment-act-2026-06-28-fr/p-07b6008f6f9431ce412c520d (context), flexi-job-amendment-act-2026-06-28/p-79157afd5e9b7db46ba5f6a2 (context), fod-waso-flexi-job-contract/p-7148357db7f06282180cde17 (context), fod-waso-flexi-job-contract/p-a23911c037ba3c8ee0e6a138 (cited), fod-waso-flexi-job-contract/p-b8f789237b07cf1cb8cb899f (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), rsz-dmfa-flexi-scope/p-c4667aa2aa34afeee11a7ada (context), rsz-dmfa-flexi-scope/p-360445ae29d66f378a6bf956 (cited), rsz-dmfa-flexi-scope/p-db705241c5996aa45b0ad458 (cited), rsz-dmfa-flexi-scope/p-b89e5a0d356db49b73c46d42 (cited), rsz-dmfa-flexi-scope/p-9a308c5acea8b3510aa09e02 (context), rsz-dmfa-flexi-scope/p-ff6d88289049ddd57931dc16 (context), rsz-dmfa-flexi-scope/p-bf42e845795e588c17b7dfc4 (cited), rsz-dmfa-flexi-scope/p-298d563123627eabaf6d1f93 (context), chamber-doc-56-1526-001-flexi-job-bill/p-d205a8479b657bcc6e9e69b2 (context), chamber-doc-56-1526-001-flexi-job-bill/p-402f4fc8e31602263e1fe3ce (cited), chamber-doc-56-1526-001-flexi-job-bill/p-dd7c54d9d43c96410da25f0b (context), chamber-doc-56-1526-001-flexi-job-bill/p-074a1167b9357cd31c5bece3 (cited), chamber-doc-56-1526-001-flexi-job-bill/p-323c783c06d6c4f1ec893b8a (context), liantis-flexi-job-sector-exclusions/p-a64cb4ac99c9a9123b0b9c69 (context), liantis-flexi-job-sector-exclusions/p-deb2cae32b43a721a85a259f (cited), liantis-flexi-job-sector-exclusions/p-c85733714548a265aab1e442 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), flexi-job-amendment-act-2026-06-28/p-4eff45fa94dc893726873988 (context), flexi-job-amendment-act-2026-06-28/p-6c98ee97b849e4e100b44a4d (cited), flexi-job-amendment-act-2026-06-28/p-d8bf1fc0357583b71a5cc000 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1d432c5d-54b7-4a26-ad8e-9decc879404a","kind":"definition","title":"From 1 July 2026: the flexi-job rules apply to all employers and workers under the Act of 27 June 1969 unless a royal decree excludes them wholly or partly; a sector exclusion needs a sector agreement and a unanimous request to RSZ by 30 September (Act of 16 November 2015, art. 2, as replaced by the Act of 28 June 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e2","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten"},{"id":"e3","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair"},{"id":"e4","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair"},{"id":"e5","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"De vraag tot uitsluiting of toelating bedoeld in voorgaande paragrafen wordt uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt."},{"id":"e6","sourceId":"flexi-job-amendment-act-2026-06-28-fr","passageId":"p-6008674264da69b33a37f904","quote":"la demande unanime de la commission ou sous-commission paritaire"},{"id":"e7","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar"},{"id":"e8","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6d63e52d6e4c10e7e1cdb7e3","quote":"uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn"},{"id":"e9","sourceId":"fod-waso-flexi-job-contract","passageId":"p-a23911c037ba3c8ee0e6a138","quote":"Daarnaast kunnen bepaalde sectoren of categorieën van werkgevers geheel of gedeeltelijk uitgesloten zijn."},{"id":"e10","sourceId":"fod-waso-flexi-job-contract","passageId":"p-a23911c037ba3c8ee0e6a138","quote":"De mogelijkheid bestaat evenwel voor de sectoren (of de bevoegde overheden in de publieke sector) om een gehele of gedeeltelijke uitsluiting te vragen."},{"id":"e11","sourceId":"fod-waso-flexi-job-contract","passageId":"p-b8f789237b07cf1cb8cb899f","quote":"Daarnaast moet er een systeem van toepassing zijn dat al de prestaties van de flexi-jobwerknemer registreert en bijhoudt."},{"id":"e12","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-360445ae29d66f378a6bf956","quote":"Vanaf 1 juli 2026 wordt het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. Een beperkt aantal sectoren of activiteiten blijft echter uitgesloten."},{"id":"e13","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-db705241c5996aa45b0ad458","quote":"moet uiterlijk op 30 september aan de RSZ tegen ontvangstbevestiging worden overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt"},{"id":"e14","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-b89e5a0d356db49b73c46d42","quote":"op basis van door de RSZ controleerbare criteria"},{"id":"e15","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-bf42e845795e588c17b7dfc4","quote":"Instructies 2026/4"},{"id":"e16","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-402f4fc8e31602263e1fe3ce","quote":"18. Gevraagd of de uiterlijke datum van 30 september voor"},{"id":"e17","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-074a1167b9357cd31c5bece3","quote":"Een lichte overschrijding van de termijn leidt dus"},{"id":"e18","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-074a1167b9357cd31c5bece3","quote":"Indien de aanvraag nog kan"},{"id":"e19","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit."},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs."},{"id":"e21","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."},{"id":"e22","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6c98ee97b849e4e100b44a4d","quote":"Voor het jaar 2026 is een gehele of gedeeltelijke uitsluiting of toelating van sectoren mogelijk op kwartaalbasis."},{"id":"e23","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-d8bf1fc0357583b71a5cc000","quote":"kan de Koning, bij in Ministerraad overlegd besluit en tot uiterlijk 31 augustus 2026:"}],"actor":{"text":"Employers and workers subject to the Act of 27 June 1969 on social security for workers; for exclusions, the social partners of the joint committee or subcommittee.","evidenceIds":["e1","e2"]},"action":{"text":"The flexi-job chapter of the Act of 16 November 2015 applies to them, unless they are wholly or partly excluded. The social partners can agree to exclude flexi-jobs wholly or partly, or to allow them again; this takes a royal decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Exclusion procedure in the Act (legislation, art. 2, §§ 2 and 5 of the Act of 16 November 2015 as replaced by art. 5 of the Act of 28 June 2026, Dutch and French texts): a whole or partial exclusion of a joint committee's sector takes a royal decree deliberated in the Council of Ministers, on the unanimous request of the competent joint committee or subcommittee and on condition that the social partners concluded a collective agreement on it at that level; the request must reach RSZ, against acknowledgement of receipt, by 30 September at the latest to be taken into the next royal decree entering into force on 1 January of the following year.","evidenceIds":["e3","e4","e5","e6"]},{"text":"An exclusion or new admission starts on 1 January of the next calendar year, on a date set by royal decree.","evidenceIds":["e7"]},{"text":"Art. 38, § 5/1 of the Income Tax Code 1992, as replaced by art. 4 of the 2026 Act, denies the flexi-job tax exemption on pay of workers excluded under art. 2, §§ 2-8 of the 2015 Act and not readmitted.","evidenceIds":["e8"]},{"text":"FOD WASO guidance (INSTRUCTION, not law): sectors (or public authorities) may request whole or partial exclusion, and certain sectors or categories of employers may be wholly or partly excluded; for the current scope it refers to the RSZ administrative instructions. It also says a system must apply that records and keeps all of the flexi-job worker's work.","evidenceIds":["e9","e10","e11"]},{"text":"RSZ DmfA instructions 2026/4 (INSTRUCTION, not law): from 1 July 2026 flexi-jobs are in principle open to the whole private and public sector with a limited number of sectors or activities excluded; a private-sector request for exclusion or readmission must reach RSZ by 30 September to be taken into the next royal decree in force on 1 January; exclusions must be defined by criteria RSZ can check.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Parliamentary document (SECONDARY, not law): in the Council of State advice printed in bill 56K1526/001, asked whether the 30 September date is a time limit of order, the government's delegate answered that the remaining time is needed to draft and publish the royal decree, that a slight overrun does not automatically lead to exclusion from that decree, and that a request that can still be processed will be.","evidenceIds":["e16","e17","e18"]},{"text":"Liantis (SECONDARY_SOURCE, commentary, article dated 2 October 2026): sectors exclude or limit flexi-jobs each year on 1 January by royal decree after a sector agreement.","evidenceIds":["e19"]}],"exceptions":[{"text":"Artistic, artistic-technical and artistic-support functions that cover activities under the Act of 16 December 2022 on the Arts Work Commission are excluded from flexi-jobs in all cases (art. 2, § 7).","evidenceIds":["e20"]}],"timing":[{"text":"In force from 1 July 2026 (art. 17 of the Act of 28 June 2026).","evidenceIds":["e21"]},{"text":"For the year 2026 only, a whole or partial exclusion or admission of sectors was possible on a quarterly basis (art. 14).","evidenceIds":["e22"]},{"text":"Until 31 August 2026 at the latest the King could turn the partial admissions of the royal decree of 18 April 2024 into partial exclusions and keep the whole or partial exclusions of that decree (art. 15).","evidenceIds":["e23"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the general scope rule and the exclusion procedure from 1 July 2026. The original keeps its text and history.","Sources: flexi-job-amendment-act-2026-06-28 (the amending act as published, arts. 4, 5, 14, 15 and 17) and its French text. The consolidated Act of 16 November 2015 (flexi-job-act-2015-11-16) was not read here. Art. 2, §§ 3 and 4 set separate request routes for public employers; they are not summarised here.","The rule until 30 June 2026 is in lk-da1ed738-1dc5-438b-9676-17b76ec29844. Exclusions: lk-2be18f92-0652-46d2-b406-1ac7506c488a (royal decree of 30 August 2026, from 1 July 2026), lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8 (PC 121 from 1 January 2027) and lk-006307b3-6551-48dd-8636-663c23e1dee2 (PC 124 sector agreement, 1 July 2026 to 30 June 2027). The duty to send flexi-wage data to RSZ is in lk-65c5f8f4-794e-4220-9107-dac8a2359c7a.","Tax side: the Income Tax Code wording cited is the amending text, not a consolidated version; how that applies to the PC 124 exclusion was not analysed here.","White-collar workers in construction (PC 200) and other field-service sectors were checked only against the RSZ list, which does not name PC 200.","The Chamber documents 56K1526/001 to /009 are preparatory, not law; only the delegate's answer on the 30 September date is quoted.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e1","e21"],"note":"Act of 28 June 2026, arts. 5 and 17: the new art. 2 is in force from 1 July 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Act; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the general scope rule and the exclusion procedure from 1 July 2026."}]}
```

## lk-2be18f92-0652-46d2-b406-1ac7506c488a

- inputSha256: `324f1fab3356a782e381a2930bf593e330052e6c0c30975e4d59cc11c204597c`
- dependencyDigests: `{}`
- passages: flexi-job-scope-royal-decree-2026-08-30/p-c0b328941813338028eb2e5a (context), flexi-job-scope-royal-decree-2026-08-30/p-00a79072881f01be5483358c (cited), flexi-job-scope-royal-decree-2026-08-30/p-e0dd85a907d3aa755f5684bf (context), rsz-dmfa-flexi-scope/p-def10e3e03c60e253fc4498f (context), rsz-dmfa-flexi-scope/p-370723642dec6a3e1d4aba54 (cited), rsz-dmfa-flexi-scope/p-911fa25ed8f1c1f0e3be4805 (context), rsz-dmfa-flexi-scope/p-ff6d88289049ddd57931dc16 (context), rsz-dmfa-flexi-scope/p-bf42e845795e588c17b7dfc4 (cited), rsz-dmfa-flexi-scope/p-298d563123627eabaf6d1f93 (context), flexi-job-scope-royal-decree-2026-08-30/p-06c0cf11838503d22d364829 (cited), flexi-job-scope-royal-decree-2026-08-30/p-1acae199663bcc13ec02e9b9 (context), news-flexi-job-scope-2026-06-22/p-f85f7a146ad51b701c895a7e (cited), news-flexi-job-scope-2026-06-22/p-cab3707f2a4dbc3f0b087ef7 (cited), news-flexi-job-scope-2026-06-22/p-383fd6fa27d169f3295488cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2be18f92-0652-46d2-b406-1ac7506c488a","kind":"exception","title":"From 1 July 2026: private sectors excluded from flexi-jobs by the royal decree of 30 August 2026: domestic workers (PC 323), agriculture (PC 144) and, in part, funeral undertakers (PC 320), horticulture (PC 145) and sea fishing (PC 143)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015"},{"id":"e2","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"1° de dienstboden en hun werkgevers"},{"id":"e3","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"2° het paritair comité voor de begrafenisondernemers (PC 320), met uitzondering van de handarbeiders die activiteiten uitoefenen zoals bedoeld in artikel 2/4, tweede lid, van de wet van 27 juni 1969"},{"id":"e4","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"3° het paritair comité voor de landbouw (PC 144);"},{"id":"e5","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"4° het paritair comité voor het tuinbouwbedrijf (PC 145), met uitzondering van de in artikel 1, § 1, van het koninklijk besluit van 17 maart 1972"},{"id":"e6","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"5° het paritair comité voor de zeevisserij (PC 143), met uitzondering van het walpersoneel tewerkgesteld bij werkgevers onder de werkgeverscategorie 019 en het personeel van de pakhuizen tewerkgesteld bij werkgevers onder de werkgeverscategorie 086."},{"id":"e7","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-370723642dec6a3e1d4aba54","quote":"Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)"},{"id":"e8","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-370723642dec6a3e1d4aba54","quote":"Dienstboden (PC 323 - werkgeverscategorie 037)"},{"id":"e9","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-bf42e845795e588c17b7dfc4","quote":"Instructies 2026/4"},{"id":"e10","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"a) het aanleggen en/of onderhouden van parken, tuinen, sportterreinen, recreatieterreinen, groene zones, begraafplaatsen, met inbegrip van begraafplaatsen van vreemde militairen in België;"},{"id":"e11","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"b) het aanleggen en/of onderhouden in eigen beheer van parken, tuinen, sportterreinen, recreatieterreinen of groene zones, wanneer de werklieden van de onderneming hoofdzakelijk aan deze activiteiten zijn tewerkgesteld;"},{"id":"e12","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-06c0cf11838503d22d364829","quote":"Dit besluit treedt in werking op 1 juli 2026."},{"id":"e13","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"Hoort bij Ministerraad van 20 juni 2026"},{"id":"e14","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"kan daarbij tot uiterlijk 31 augustus 2026 de gedeeltelijke toelatingen omvormen tot gedeeltelijke"},{"id":"e15","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"Het huidige ontwerp van koninklijk besluit voert deze delegatie uit voor de sectoren die aangaven dat ze"},{"id":"e16","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-cab3707f2a4dbc3f0b087ef7","quote":"Het ontwerp wordt ter advies voorgelegd aan de Raad van State."}],"actor":{"text":"Employers and workers of the private sectors named in art. 1 of the royal decree of 30 August 2026.","evidenceIds":["e1"]},"action":{"text":"Are excluded from chapter 2, sections 1 to 4, of the Act of 16 November 2015, so no flexi-jobs under it: (1) domestic workers and their employers (PC 323); (2) funeral undertakers (PC 320), in part; (3) agriculture (PC 144); (4) horticulture (PC 145), in part; (5) sea fishing (PC 143), in part.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"RSZ DmfA instructions 2026/4 (INSTRUCTION, not law): the list of whole or partial sector exclusions names PC 323, PC 320, PC 144, PC 145 and PC 143, and neither PC 124 nor PC 121.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"PC 320: manual workers doing the activities of art. 2/4, second paragraph, of the Act of 27 June 1969 are not excluded.","evidenceIds":["e3"]},{"text":"PC 145: employers and workers whose activity is laying out and/or maintaining parks, gardens, sports grounds, recreation grounds, green zones and cemeteries are not excluded; the same holds for doing so under own management where the undertaking's workers are mainly employed on it.","evidenceIds":["e5","e10","e11"]},{"text":"PC 143: shore staff of employers in category 019 and warehouse staff of employers in category 086 are not excluded.","evidenceIds":["e6"]}],"timing":[{"text":"In force from 1 July 2026.","evidenceIds":["e12"]},{"text":"Government press release (news.belgium.be, 22 June 2026, INSTRUCTION, not law): after the Council of Ministers of 20 June 2026 the draft decree used the government's delegation, open until 31 August 2026 at the latest, to turn partial admissions into partial exclusions and keep earlier exclusions, for the sectors that said they wanted to keep their flexi-job rules; the draft was sent to the Council of State for advice.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the sector exclusions of the royal decree of 30 August 2026. The original keeps its text and history.","The decree does not name PC 124 (construction). For PC 124 there is only a sector agreement: see lk-006307b3-6551-48dd-8636-663c23e1dee2. PC 121 (cleaning) is added from 1 January 2027: see lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8. General rule: lk-1d432c5d-54b7-4a26-ad8e-9decc879404a.","Art. 2 of the decree (a maximum share of flexi-jobs in Flemish childcare) concerns another sector and is not summarised here.","The decree was published on 9 September 2026 and is in force from 1 July 2026. The Council of State held that such a retroactive exclusion was not allowed (opinion 79.644/16, as cited in its later opinion 80.148/16, p-7c92197b40e659f5648a8cdf). Whether the decree has been challenged was not researched.","The government release of 22 June 2026 is a press release on a draft, not law. It names the royal decree being repealed as of 18 April 2026 in one sentence and 18 April 2024 in another; that decree is not archived here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12"],"note":"Art. 3 of the royal decree of 30 August 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date. The royal decree of 29 November 2026 only adds PC 121 from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the sector exclusions of the royal decree of 30 August 2026."}]}
```

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `0c24c0f5d68e2cd5d2186a82da5f93928d324f1f61a781c8617e4a8759ce865c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (context), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (cited), pc124-wage-scales-cao-binding-2015-04-10/p-91216db11f3c844809c0464c (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (context), pc124-wage-scales-cao-binding-2022-06-26/p-dce33af843210f7f8a82fe78 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-25154a729133bc0b02244d12 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-09d75c42e1e96ef92fe2846d (context), pc124-wage-scales-cao-binding-2022-06-26/p-a90602765f170b64dab9f219 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-86ff8fcd7b4920358855000e (context), pc124-wage-scales-cao-binding-2022-06-26/p-40a19888b24ca0e8a707c694 (context), pc124-wage-scales-cao-binding-2022-06-26/p-e9c98a354ead7d5e1d9c9af9 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-5e0243256b29c7ef4865a0ed (cited), pc124-wage-scales-cao-binding-2022-06-26/p-96ca72e06051364ecfa27a67 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of the worker's own category (or of the highest-qualified team member); index adjustments since 1 June 2026 fall under the statutory wage moderation (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-d5eba4aea34d80da9eaa7685","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-39ac4e92aa0e38a268a17fbc","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)"},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e35","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e36","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer"},{"id":"e37","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-25154a729133bc0b02244d12","quote":"26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021"},{"id":"e38","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-dce33af843210f7f8a82fe78","quote":"Inhoudstafel van 23 november 2022"},{"id":"e39","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-a90602765f170b64dab9f219","quote":"onder het nummer 170263/CO/124)"},{"id":"e40","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-e9c98a354ead7d5e1d9c9af9","quote":"zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :"},{"id":"e41","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-5e0243256b29c7ef4865a0ed","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021."},{"id":"e42","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e43","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e44","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e45","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e46","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e49","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e50","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e51","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"exceptions":[{"text":"Since 1 June 2026 the index adjustment of these wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent. The chapter also applies to wage scales and amounts set at sector level (art. 58, third paragraph). How the moderation affects the 10% floor of art. 14 is not settled by an archived text (see limitations).","evidenceIds":["e42","e43","e44","e45","e46","e47","e48","e49"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e42","e50","e51"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category minimum wages and their quarterly indexation are set by archived binding instruments: agreement 123027/CO/124 of 12 June 2014 (arts. 4 and 5; royal decree of 10 April 2015, Gazette of 6 May 2015, generally binding from 1 July 2014) and its amendment 170263/CO/124 of 1 December 2021 (art. 3: art. 4, § 5, with the minimums on 1 December 2021; royal decree of 26 June 2022, Gazette of 23 November 2022, generally binding from 1 December 2021). The amounts change every quarter, so no minimum in euro is stated here. For index adjustments since 1 June 2026, see the exceptions.","evidenceIds":["e1","e2","e5","e14","e22","e28","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e23","e24","e42"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. The royal decree declaring 123570 binding is archived separately (see the update of 9 December). The archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch arts. 13 to 15. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same.","The value recorded here is the binding percentage rule of art. 14. The binding agreements 123027/CO/124 and 170263/CO/124 give earlier category amounts and the indexation formula. The foreman rule is recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74.","Which amount is the minimum for a category IV team leader is not settled by an archived text: art. 14 of the worker-categories agreement sets a floor of 10% above the category wage and contains no index clause of its own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month, also for sector scales (art. 58, third paragraph), and treats contrary clauses as non-existent (art. 61). The official amount listed for the fourth quarter of 2026 is lower than 1.10 x category IV; the figures and the calculation that explains them are in lk-9cf39851-dd75-45ad-a20b-92193a11f351. No royal decree under art. 62, and none ending the first period, was found in the archive. Have the social secretariat confirm the amount. Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md, under D-047877e9-2593-41f5-8123-bc55b8264a28) lists the difference as documentation only; guidance never sets the value.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: the euro amounts of the posting sheet were removed, because they apply only until 31 December 2026 and change every quarter. The same amounts are in lk-9cf39851-dd75-45ad-a20b-92193a11f351. The foreman's 20% is in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. lk-33d17f42-06f7-4089-a4cc-99aaca8bf209 states the same 10 per cent rule from the worker's side, without the moderation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e42"],"note":"Start of this version, with the wage moderation. The 10 per cent rule itself has been generally binding since 1 July 2014 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The agreement runs for an indefinite period. The end of the first moderation period is still to be set by the King."},"verifiedOn":"2026-12-25"}}
```

## lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d

- inputSha256: `181c86b311b3dd1d9d33f8ed5bff07911c916a4073650d9684ee8d99614108ac`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d","kind":"threshold","title":"Overtime performed from 1 January to 31 December 2026: hour ceilings of the employee's overtime tax reduction (art. 154bis WIB 92, income 2026) — 180 hours, 280 hours for road or rail works with presence registration, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering is gelijk aan 24,75 %"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Art. 154bis, negende lid, a), treedt in werking op 01.04.2026"},{"id":"e13","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;"},{"id":"e14","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e15","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e16","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies; also agency workers placed with employers subject to the Act of 5 December 1968 (not those placed with the listed public companies).","evidenceIds":["e1","e4"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (180 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"280 hours for employees and agency workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works for which the authority directly or indirectly imposes weekend, holiday or night work, on condition that the employers use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and to the extent that the workers actually did those works during the overtime hours. There is no separate ceiling for works on immovable property.","evidenceIds":["e5","e6","e7"]},{"text":"360 hours for employees of, and agency workers placed with, employers of the hotel joint committee. Not construction.","evidenceIds":["e8"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e9"]}],"exceptions":[{"text":"No reduction for overtime whose tax is reduced under arts. 155 or 156, or that qualifies for art. 38, § 1, first paragraph, 30°. For overtime performed from 1 April 2026 the same goes for overtime that qualifies for 29°/1 of that paragraph (exempt voluntary overtime).","evidenceIds":["e10","e11","e12","e13"]},{"text":"No reduction for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours: 120 hours from 1 January to 31 March 2026 (art. 54 of the Act of 10 February 2026).","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"180 hours in general; 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e5","e8"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed in 2026. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs).","Overtime performed in 2025 is in lk-cab7f308-6082-41a7-a14e-1002084106b5, with the open point on such overtime paid in 2026; overtime performed from 1 January 2027 is in lk-58ad0456-690b-4cb3-9fc4-940571cedf30.","The temporary raise to 180 hours for all sectors is repealed because 180 hours is now the general ceiling.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed in 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17"],"note":"Applies to overtime performed from this day (Act of 15 July 2026, arts. 47 and 49)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e18"],"note":"Exclusive: the income-2027 version, which adds an exclusion, applies to overtime performed from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-58ad0456-690b-4cb3-9fc4-940571cedf30

- inputSha256: `a7cdacaef37a8df916242fb7437d7832029bcfe80fbee9e712e1596bef58f86c`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-58ad0456-690b-4cb3-9fc4-940571cedf30","kind":"threshold","title":"Overtime performed from 1 January 2027: hour ceilings and exclusions of the employee's overtime tax reduction (art. 154bis WIB 92, income 2027) — 180 hours, 280 hours for road or rail works with presence registration, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd."},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;\nb) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k)."},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies; also agency workers placed with employers subject to the Act of 5 December 1968 (not those placed with the listed public companies).","evidenceIds":["e1","e3"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (180 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2"]},"conditions":[{"text":"280 hours for employees and agency workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works for which the authority directly or indirectly imposes weekend, holiday or night work, on condition that the employers use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and to the extent that the workers actually did those works during the overtime hours. There is no separate ceiling for works on immovable property.","evidenceIds":["e4","e5","e6"]},{"text":"360 hours for employees of, and agency workers placed with, employers of the hotel joint committee. Not construction.","evidenceIds":["e7"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e8"]}],"exceptions":[{"text":"No reduction for overtime that qualifies for art. 38, § 1, first paragraph, 29°/1 or 30°, or whose tax is reduced under arts. 155 or 156.","evidenceIds":["e9"]},{"text":"New from 1 January 2027: no reduction for overtime that qualifies for art. 171, 1°, e) or k) WIB 92.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"180 hours in general; 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e4","e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed from 1 January 2027. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs).","The text for 2026 is in lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d; the ceilings are the same. What art. 171, 1°, e) and k) cover is not examined here.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"The added exclusion takes effect on 31 December 2026 and applies to overtime performed from 1 January 2027 (Act of 15 July 2026, arts. 52 and 54)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `1d9afd3ec2f97214055e7b319dac4f0ee4054b18b6c6f01b2da02435f5fdb0bb`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-1de8b83df9bf153836d7bebf (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR, guidance), derogation until 31 May 2026: working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"Artikel 55. §1. In afwijking op artikel 4 van de wet"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL (1 January 2006 - 31 May 2026): could set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","The sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications; for art. 55 the agreement (78810) and its binding decree of 24 September 2006 are archived and are recorded in lk-acf396ee-61f0-4885-9c8e-2e95433f5aff.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source. The delivery exception is recorded in lk-acf396ee-61f0-4885-9c8e-2e95433f5aff.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The wording of art. 4, 1°, and art. 4bis of the Act of 6 April 1960 before their repeal is not archived, so no claim is made about what they provided. Whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force from 1 June 2026 was not checked; the company administrator, not Flie, would settle the value the company applies."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11","e12","e13"],"note":"Start of the rule that the sheet reproduces: art. 55 of the PC 124 agreement of 22 December 2005 (78810), in force from 1 January 2006 (art. 58). The sheet itself is guidance without a period of its own."},"applicationUntil":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Exclusive, only for the derogation stated here: art. 4, 1°, and art. 4bis of the Act of 6 April 1960 were repealed from 1 June 2026, so from then there is nothing left to derogate from on the hours of the working day. Whether the 06:00 and 19:00 limits of the agreement still bind on their own is unknown; lk-acf396ee-61f0-4885-9c8e-2e95433f5aff records the agreement and keeps that question open."},"verifiedOn":"2026-12-25"}}
```

## lk-7de305a5-c478-4dbd-bc93-071a8e083578

- inputSha256: `70eb0dd3d436529b9429ee85b10a2b9d4ab83ece57702e183d45c64ea54f2cbb`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-c5e4c61d79903ff517799f08 (context), inasti-withholding-fr/p-4e23bfd63f92386f806b21ce (cited), inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7de305a5-c478-4dbd-bc93-071a8e083578","kind":"threshold","title":"RSVZ withholding: social debts counted and excluded (royal decree no. 38 art. 15/1, § 1, 5°); debts whose sum does not exceed EUR 558.55, indexed each 1 January, are not counted (EUR 2,647.00 for 2026 only, per RSVZ)","actor":{"text":"Contractor or subcontractor (sole trader or company) with self-employed social debts.","evidenceIds":["e1","e7"]},"action":{"text":"Law (art. 15/1, § 1, 5°): counted as social debts are the payable social contributions in principal and accessories and the administrative fines under royal decree no. 38 or its implementing decree; the amounts owed as jointly liable under art. 15, § 1, third paragraph (e.g. a company for its partners or directors); and the annual flat-rate contribution of art. 91 of the Act of 30 December 1992, the increases of art. 93 of that Act and the accessories owed by the company. RSVZ guidance (not law): RSVZ currently counts only the fines for failing to register active partners and helpers in the KBO and for failing to withhold, and will include the fines for late and fictitious affiliation and any costs only in a later phase.","evidenceIds":["e8","e9","e10","e1","e2","e7","e17"]},"exceptions":[{"text":"Not counted (law): amounts whose sum does not exceed the indexed threshold (EUR 558.55 base, see quantities); amounts whose payment term had not yet expired when RSVZ checks under § 2 whether there are social debts; and amounts under a correctly kept payment plan with the social insurance fund or with the bailiff. RSVZ guidance states the same three exclusions.","evidenceIds":["e11","e12","e13","e3","e5"]},{"text":"Not counted (law): amounts for which the debtor already has a debt referred to in art. 30bis or 30ter of the Act of 27 June 1969 (RSZ withholding debts) and referred to in art. 55 of the Code of amicable and forced recovery of tax and non-tax claims (tax withholding debts). RSVZ guidance reads this as: an enterprise already designated as a debtor of social debts with the RSZ and of tax debts with the FPS Finance is not designated as an RSVZ debtor.","evidenceIds":["e14","e16"]}],"timing":[{"text":"RSVZ guidance (not law): introduction in stages, starting with the highest aggregated debts; no archived legal text provides this phasing.","evidenceIds":["e4"]}],"quantities":[{"text":"Law: EUR 558.55, linked to the index of art. 14, § 1 and adjusted on 1 January each year; the King may raise it to at most EUR 5,000 by decree deliberated in the Council of Ministers.","evidenceIds":["e11","e15"]},{"text":"RSVZ guidance: for reference year 2026 only (until 31 December 2026) the threshold is EUR 2,647.00, the indexed amount as published by RSVZ; see the index computation in the limitations. The amount changes on 1 January 2027; the amount for 2027 is not archived. The 2026 amount has its own record, lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8.","evidenceIds":["e3","e6","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified. The list of counted debts in art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) includes administrative fines under the decree generally; the guidance's later inclusion of late and fictitious affiliation fines and the phased introduction by debt size are administrative practice with no archived legal text. Flie should rely on the official status, not compute debts.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) lists as counted debts the due contributions with accessories, fines for not registering working partners and helpers in the KBO, fines for late and fictitious affiliation, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories. These match the categories in royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), whose 'administratieve geldboeten zoals bedoeld in dit besluit' covers the KBO fines of art. 17bis, §§ 1ter-1quater. Its exclusions for an unexpired payment term, a correctly kept payment plan and a debtor also designated for RSZ and tax debts match § 1, 5° (p-598ed73ca5f65638c93131da). securex-withholding-construction-cleaning-faq (p-eae667f99d5893321037fcf8) adds that a company's joint liability for its active or helping partners' debts can be counted, which matches the 'hoofdelijke aansprakelijke' indent.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) lists amounts contested before a court as an exception to the RSVZ withholding and states the private-principal exception simply as 'de opdrachtgever is een particulier'. royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts, and § 7 (p-d12402609870d65fa559f543) excludes only a natural person having the works done exclusively for private purposes. DLPA is private commentary and does not add exceptions to the law text.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338), citing INASTI, lists the counted debts as due contributions with principal and accessories, the administrative fines for not registering working partners and helpers in the KBO and for not withholding, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories, and says INASTI will take fines for late or fictitious affiliation and any costs into account only in a later phase. Excluded, though still owed to the fund: debts whose aggregate does not exceed EUR 2,647 (2026), amounts whose payment term has not expired, and amounts under a payment plan duly kept with the fund or the bailiff; introduction is phased, starting with the highest aggregated debts, so a co-contractor that is green now can be designated at a later update. liantis-rsvz-withholding (guidance; p-b1aa7e1fe726698981a2b1ab) lists unpaid contributions, administrative fines, amounts owed as jointly liable, the company contribution and surcharges. These fit royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da); the phasing by debt size and the deferral of affiliation fines are administrative choices with no archived legal basis.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) counts fines for late and fictitious affiliation now, whereas oeccbb-inasti-withholding-2026-10-26 (p-7cb872e1f76bcf256982e338) reports that INASTI will include them only in a later phase. Both are guidance; royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) counts administrative fines under the decree without phasing, so neither source settles when RSVZ applies them in practice.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338) reports that INASTI's communication to enterprises adds debts under litigation before the courts to the excluded debts, while INASTI's reference page does not. DLPA's contested-debt exception therefore has an INASTI communication behind it, but still no basis in the archived art. 15/1, § 1, 5° (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the earlier contradiction line stands, now as a conflict between two INASTI texts as well as with the law text.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-ea0c04345606c89efc2546b3) says a social debt mainly comprises unpaid self-employed contributions, certain administrative fines ('bepaalde administratieve geldboetes') and the annual company contribution; debts under a payment plan that is kept or under dispute before the courts do not count, and debts below 'de wettelijke drempel (2.647 euro voor 2026)' do not lead to withholding. The EUR 2,647 matches the index computation recorded above and the 'certain' fines fit the phased inclusion reported by OECCBB (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338). Current force not certified.","Contradiction: RSVZ's own press release (news-rsvz-withholding-2026-09-28 p-ea0c04345606c89efc2546b3; same text in rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) excludes debts under dispute before the courts, which is the INASTI communication to enterprises that OECCBB reports (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338), whereas royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts. The press release is guidance and does not add an exception to the law text; no archived legal text for the exclusion was found.","Whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, undated, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0, footnote 6): RSZ also says the fines for late and false affiliation and any costs 'zullen in een latere fase worden behandeld'. Two administrations' guidance (RSVZ via OECCBB, and RSZ) now say 'later phase', against the DLPA commentary alone. This narrows the contradiction between guidance sources but does not settle it: art. 15/1, § 1, 5° counts administrative fines under the decree without phasing, and no text gives the date of the later phase.","LR5 improvement 2026-12-10: the counted debts, the four exclusions and the EUR 558.55 base amount are now cited from royal decree no. 38 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da; e8 to e15). Added the fourth statutory exclusion (debtor already has a debt under arts. 30bis or 30ter of the Act of 27 June 1969 and art. 55 of the recovery code; INASTI's reading at e16) and 'or with the bailiff' to the payment-plan exclusion. The fines list now follows the law; RSVZ's phased practice (KBO and withholding fines first, late and fictitious affiliation fines later, e1 and e17) and the staged introduction are labelled guidance. The royal decree of 17 July 2024 and any instrument setting the 30 October 2026 start were not archived and remain unread."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"Les cotisations sociales exigibles en tant qu’indépendant (principal et accessoires) ainsi que les amendes administratives pour non-respect de l’obligation d’inscription des associés actifs et des aidants à la BCE et du non-respect de l’obligation de retenue."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"La cotisation annuelle forfaitaire ainsi que les accessoires dont la société est redevable."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"dans la mesure où la somme de ces montants ne dépasse pas un seuil indexé chaque année (fixé à 2.647,00 euros pour l'année de référence 2026)."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"L’introduction de l’obligation de retenue se fera par étapes en fonction du montant de la dette sociale agrégée en commençant par les dettes sociales agrégées les plus élevées."},{"id":"e5","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"dans la mesure où ces montants font l'objet d'un plan d'apurement dûment respecté"},{"id":"e6","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro."},{"id":"e7","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,\nderde lid;"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en\ndiverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap\nverschuldigde aanhorigheden."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot\nmaximaal 5.000 euro."},{"id":"e16","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances."},{"id":"e17","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"Les amendes administratives pour affiliation tardive et fictive et les frais éventuellement exposés seront repris dans une phase ultérieure."},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e18"],"note":"Justel note: art. 15/1 inserted by the Programme Act of 22 December 2023, art. 65, in force 1 July 2024. RSVZ guidance (not law) has withholdings applied from 30 October 2026. The amount of EUR 2,647.00 is for 2026 only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the list of debts, the exclusions and the base amount of EUR 558.55; later amendments not checked. The indexed amount of EUR 2,647.00 ends on 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-92a95cf9-b547-4644-a79b-cd465c07e596

- inputSha256: `6cd5943386dfedbe77859657dd38993fd555f9e229d72fa07a1a66e3e3ebc196`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a95cf9-b547-4644-a79b-cd465c07e596","kind":"financial","title":"Employability budget (EUR 1,800 base amount, indexed yearly) for workers dismissed by the employer with a theoretical notice of at least 30 weeks, financed by employer contributions on the part of the theoretical notice beyond two thirds of it and in any case beyond 26 weeks (Employment Contracts Act, art. 39ter, since 1 April 2025)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn"}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off budget for employability measures, requested from the RVA/ONEM; may be absent with pay during notice to follow the measures.","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not for dismissals in a restructuring under the Generation Pact Act.","evidenceIds":["e4"]},{"text":"No paid absence for these measures during a transition path under art. 37/13 (§ 3, third paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"Article 39ter in this wording was replaced by the Act of 15 May 2024, art. 139, in force 1 April 2025 per the archived footnote; the Act of 18 May 2026, art. 10 (in force 11 June 2026 per the archived footnote), changed only the wording of § 2, second paragraph, and the evaluation date in § 5, not the budget, its 30-week threshold or its financing.","evidenceIds":["e7","e12"]},{"text":"The indexed budget amounts take effect on 1 January of the year after their adjustment (art. 131).","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may raise or lower it). It is financed by the employer social contributions due on the part of the theoretical notice beyond two thirds of the notice, that threshold being at least 26 weeks (for a 30-week notice: the part beyond 26 weeks, i.e. 4 weeks), or on the matching part of an indemnity in lieu of notice; the RSZ withholds these contributions and transfers them to the RVA.","evidenceIds":["e1","e2","e6"]},{"text":"Yearly indexation: art. 131, second paragraph, of the same Act, as amended by the Act of 15 May 2024, art. 140 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. The amount for 2026 is known only from FOD WASO guidance (lk-057a7bdd-6eee-439e-a260-082dacbcd041).","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","An evaluation was due before 1 June 2026 (§ 5); its outcome is not in the archive.","The same article is also recorded, from the amending Act, in lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1.","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the right to the budget, its base amount, its yearly indexation and its financing.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-01","evidenceIds":["e7","e11"],"note":"Entry into force of the present art. 39ter and of the indexation in art. 131. The change of 11 June 2026 did not touch the budget."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the indexed amount changes each year on 1 January."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e1"],"note":"Successor for the right to the budget, its base amount, its yearly indexation and its financing."}]}
```

## lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8

- inputSha256: `2ff7a1b8019dc8e714e6d63bf3726ba27f8b7cd4f11eae9d789b99cb5a9e36eb`
- dependencyDigests: `{}`
- passages: flexi-job-scope-amendment-royal-decree-2026-11-29/p-4ac721a6b60ebbfff5bf8fa4 (context), flexi-job-scope-amendment-royal-decree-2026-11-29/p-1bd715d5b2304011c02794fe (cited), flexi-job-scope-amendment-royal-decree-2026-11-29/p-392a583df0eace765e5fdd96 (cited), flexi-job-scope-amendment-royal-decree-2026-11-29/p-ac1ff9d36d9eb4e73aeed6b8 (context), news-pc121-flexi-exclusion-2026-10-02/p-606a6ec3218f468a22a59a90 (cited), liantis-flexi-job-sector-exclusions/p-a64cb4ac99c9a9123b0b9c69 (context), liantis-flexi-job-sector-exclusions/p-deb2cae32b43a721a85a259f (cited), liantis-flexi-job-sector-exclusions/p-c85733714548a265aab1e442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8","kind":"exception","title":"From 1 January 2027: the cleaning sector (PC 121) is excluded from flexi-jobs, except for pensioners (royal decree of 29 November 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"(PC 121) met uitzondering van gepensioneerden"},{"id":"e2","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"wordt aangevuld met de bepaling onder 6°, luidende:"},{"id":"e3","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"met uitzondering van gepensioneerden als bedoeld in artikel 3, 7°, van de wet van 16 november 2015"},{"id":"e4","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-392a583df0eace765e5fdd96","quote":"Dit besluit treedt in werking op 1 januari 2027."},{"id":"e5","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het blijft echter mogelijk voor sectoren om een gehele of gedeeltelijke uitsluiting uit het toepassingsgebied te vragen."},{"id":"e6","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"uit te sluiten uit het toepassingsgebied van de flexi-jobs, behalve voor wat de gepensioneerden betreft"},{"id":"e7","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het PC 121 heeft hieromtrent een collectieve arbeidsovereenkomst gesloten en de vraag tot gedeeltelijke uitsluiting gesteld."},{"id":"e8","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 30 augustus 2026"},{"id":"e9","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het ontwerp wordt ter advies voorgelegd aan de Raad van State."},{"id":"e10","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces."},{"id":"e11","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren"}],"actor":{"text":"Employers and workers under the joint committee for cleaning (PC 121).","evidenceIds":["e1"]},"action":{"text":"From 1 January 2027 they are excluded from the flexi-job scheme of the Act of 16 November 2015; pensioners are not excluded.","evidenceIds":["e2","e1"]},"exceptions":[{"text":"Pensioners as defined in art. 3, 7°, of the Act of 16 November 2015 may still work in a flexi-job in PC 121.","evidenceIds":["e3"]}],"timing":[{"text":"In force on 1 January 2027; it does not apply before that date.","evidenceIds":["e4"]},{"text":"Government press release (news.belgium.be, INSTRUCTION, not law): on 2 October 2026 a draft royal decree amending the royal decree of 30 August 2026 was approved to exclude PC 121 except for pensioners, after PC 121 concluded a collective agreement and asked for the partial exclusion; sectors can still ask for a whole or partial exclusion. The draft was sent to the Council of State for advice.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Liantis (SECONDARY_SOURCE, commentary, 2 October 2026): at that time the decree with new exclusions 'from 1 October 2026' was still in the legislative process, and Liantis expected only PC 121 to be limited to pensioners.","evidenceIds":["e10","e11"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the PC 121 exclusion from 1 January 2027. The original keeps its text and history.","Until 31 December 2026 no royal decree excludes PC 121. General rule: lk-1d432c5d-54b7-4a26-ad8e-9decc879404a; other excluded sectors: lk-2be18f92-0652-46d2-b406-1ac7506c488a.","The government release of 2 October 2026 (INSTRUCTION, not law) concerns the draft; it matches the decree of 29 November 2026. The register records that no comparable item was found for PC 124.","Conflict between commentary and legislation: Liantis (2 October 2026) expected the exclusion to apply from 1 October 2026; the decree sets 1 January 2027. The legislation governs. The RSZ 2026/4 list also omits PC 121, consistent with the 1 January 2027 start.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4"],"note":"Art. 2 of the royal decree of 29 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decree; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the PC 121 exclusion from 1 January 2027."}]}
```

## lk-a5525523-667c-4dda-98e6-60a4a26ad6e3

- inputSha256: `3c01e685758997d3f8e8085276ef79c2afaef524ba43dff70b9c75c59af3b971`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (context), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (cited), fps-employment-posting-sheet-pc124-en/p-6c4483c7d8d619052c6b29d4 (cited), fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5525523-667c-4dda-98e6-60a4a26ad6e3","kind":"reference","title":"PC 124 public holidays 2023-2026 (until 31 December 2026): replacement days are fixed by the joint committee's decision of 10 February 2022 (royal decree of 1 April 2022, amended by the royal decree of 30 October 2025), according to the FPS Employment posting sheet","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7a8c3d24f71275b4942f1c09","quote":"10 Public Holidays (R.D.18 April 1974 art.1) :"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period\n2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)"}],"actor":{"text":"Employers of workers in PC 124, including posting employers.","evidenceIds":["e1","e2"]},"action":{"text":"Must respect the replacement days that the joint committee's decision of 10 February 2022 fixes for public holidays in the period 2023-2026.","evidenceIds":["e2","e3"]},"timing":[{"text":"Only for public holidays in the years 2023 to 2026.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-bac26262-b3dd-434a-90a2-6e4653da3fd2, which joined rules with different periods. This record holds the replacement days for 2023-2026. The original keeps its text and history.","The replacement dates themselves are not in the archive: the decision, the royal decree of 1 April 2022 (Gazette of 2 May 2022) and the royal decree of 30 October 2025 (Gazette of 10 November 2025) are cited from the sheet and were not read. Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The replacement days for 2027-2028 are in lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d, the ten public holidays in lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383, the general replacement rule in lk-ef17af57-85db-49dc-93b9-f47dfc22b03c.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2"],"note":"First day of the period 2023-2026 named in the decision. The start of the binding force of the royal decree of 1 April 2022 was not read."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: the decision covers the period 2023-2026, so the last day is 31 December 2026."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bac26262-b3dd-434a-90a2-6e4653da3fd2","evidenceIds":["e2"],"note":"This record holds the replacement days for 2023-2026."}]}
```

## lk-cab7f308-6082-41a7-a14e-1002084106b5

- inputSha256: `562f2109ac2b37fb34140742090b46aa497ddf6e2156d44f29671d84b0bd8c6a`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (context), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (context), fisconet-notice-fiche-281-10-income-2025/p-c4a58f715d789a081de4b71c (context), fisconet-notice-fiche-281-10-income-2025/p-d832065191867d7d9993b566 (cited), fisconet-notice-fiche-281-10-income-2025/p-341cfb54b8a62127c6573d6c (cited), fisconet-notice-fiche-281-10-income-2025/p-099f1005484ad9b5a1718916 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cab7f308-6082-41a7-a14e-1002084106b5","kind":"threshold","title":"Until 31 December 2025: hour ceilings of the employee's overtime tax reduction (art. 154bis WIB 92, income 2025) — 130 hours, raised to 180 hours for all sectors and for works on immovable property with presence registration, 280 hours for road or rail works, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering is gelijk aan 24,75 %"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Indien meer dan 130 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026"},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021"},{"id":"e6","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e7","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"de woorden \"2024 en 2025\" worden vervangen door de woorden \"2024, 2025 en 2026\""},{"id":"e8","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren"},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e13","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e14","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-d832065191867d7d9993b566","quote":"Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren"},{"id":"e15","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"noch wanneer deze betaling gebeurde"},{"id":"e16","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"die in aanmerking komen voor de begrenzing tot 180 uren (bouw met"},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e19","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e20","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e21","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd"},{"id":"e22","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"worden in de bepaling onder 3° de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."},{"id":"e23","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025"},{"id":"e24","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e25","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies.","evidenceIds":["e1"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (130 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"180 hours for all sectors for assessment years 2020, 2021 and 2023 to 2026 (for assessment year 2022: the extra 50 hours only if performed from 1 July to 31 December 2021).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"180 hours for workers of employers performing work on immovable property, on condition that they use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996 (no end year stated in this text).","evidenceIds":["e9"]},{"text":"280 hours for workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works and on whom the authority imposes weekend, holiday or night work, on condition that the employers use that registration system and on condition and to the extent that the workers actually did such works during the overtime hours.","evidenceIds":["e10","e11"]},{"text":"360 hours for the hotel joint committee, also for agency work for a hotel user. Not construction.","evidenceIds":["e12"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e13"]},{"text":"Guidance (FOD Financiën notice on fiche 281.10, income 2025, version of 23 January 2026): box 18 covers only overtime hours actually performed during the taxable period, whether or not and whenever the premium was paid or converted into rest, with a separate line for the 180-hour ceiling for construction with a registration system. On that reading, overtime performed in 2025 belongs on the income-2025 fiche even if paid in 2026.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"No reduction for overtime that qualifies for art. 38, § 1, first paragraph, 30°, or whose tax is reduced under arts. 155 or 156.","evidenceIds":["e17","e18"]},{"text":"No reduction for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023): 120 hours in each of the periods 1 July to 31 December 2023, 2024, and 2025 (extended from 30 June to 31 December 2025 by art. 68 of the Programme Act of 18 July 2025).","evidenceIds":["e19","e20","e21","e22"]}],"quantities":[{"text":"130 hours; 180 hours (temporary, all sectors); 180 hours (works on immovable property with registration); 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e4","e9","e10","e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed in 2025. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs). Assessment year 2026 is income 2025; that mapping is general tax law, not stated in the article.","Open: overtime performed in 2025 and paid in 2026. The 2026 text applies only to overtime performed from 1 January 2026, so earlier overtime appears to stay under the 2025 text, but no archived legislation says so for hours taxed as income 2026, nor how hours of both years combine against one yearly ceiling. Annex III KB/WIB 92 for income 2026 (withholding calculation only) uses 180 hours without a date condition. Both income-2026 Belcotax brochures (guidance) still have a 'construction with registration system' 180-hour field.","The ceilings from 1 January 2026 are in lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d. The steps of the temporary raise and the matching withholding rule (annex III, no. 45.2) are in lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed in 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e23","e24"],"note":"The income-2025 version, with the raise to 180 hours for all sectors for the whole assessment year 2026, applies from 1 July 2025. That raise also covers overtime performed from 1 January to 30 June 2025, which the earlier text already allowed."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e25"],"note":"Exclusive: the income-2026 version applies to overtime performed from 1 January 2026. This version governs overtime performed before that day."},"verifiedOn":"2026-12-25"}}
```

## lk-d8b37195-10c2-4f59-8811-711cb7d0f863

- inputSha256: `28f29750cc8b45b12dd1f721b5a78ac077e746ea5868184519a99568fb923071`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8b37195-10c2-4f59-8811-711cb7d0f863","kind":"obligation","title":"Adoption leave from 1 January 2027: five extra weeks for requests made and leave starting from that day, on top of the maximum of six weeks per adoptive parent (Employment Contracts Act, art. 30ter, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"Has a right to five extra weeks of adoption leave on top of the maximum of six weeks per adoptive parent. The five weeks are for the adoptive parent or for both adoptive parents together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The request to the employer (art. 30ter, § 3) is made on or after 1 January 2027 and the leave starts on or after that date.","evidenceIds":["e2","e3","e4"]},{"text":"With two adoptive parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8","e6","e9"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e5"]}],"timing":[{"text":"Until 31 December 2026 the increase is four weeks (lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac). It stays four weeks for a leave that was requested or that started before 1 January 2027.","evidenceIds":["e2","e3","e7","e4"]}],"quantities":[{"text":"Five extra weeks, once for both adoptive parents together.","evidenceIds":["e2","e3","e8","e6","e9"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-5b514011-09c9-4b8e-8e58-e2212c7bf322.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the five extra weeks (from 1 January 2027).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"art. 30ter, § 1, second paragraph, 5°."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the article; no end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e2"],"note":"Successor for the five extra weeks (from 1 January 2027)."}]}
```

## lk-d942da52-c3f2-494c-b5a4-cb5241019c29

- inputSha256: `cdb033c068ad3bf23b7bf9f43fddf9d096c39dbb6c3f3366794d6eb655e38544`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (cited), fps-employment-posting-sheet-pc124-en/p-39503ec3858501d21cafc093 (cited), fps-employment-posting-sheet-pc124-en/p-c159ab0b42f9f54164fee580 (context), fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (cited), fps-employment-posting-sheet-pc124-fr/p-1eff2d88249700b155883a44 (cited), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), fps-employment-posting-sheet-pc124-fr/p-274536de03295477ba07d998 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d942da52-c3f2-494c-b5a4-cb5241019c29","kind":"financial","title":"PC 124 board and lodging allowances, October to December 2026 (until 31 December 2026): housing EUR 16.95 and board EUR 35.48 per working day, according to the FPS Employment posting sheet","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-251ed14753465ac73626eff0","quote":"Art. 4. When the blue collar worker is employed on a building site that is far away from his place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Housing allowance: EUROS 12.47;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Boarding Reimbursement: EUROS 26.11."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"These amounts are adapted at the beginning of each quarter to the evolution of the consumer price"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The starting index: 100.355."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"a. increase or decrease with EUROS 0.02 for the housing allowance;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed housing allowance: EURO 16.95 (10/2026)"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed boarding reimbursement: EURO 35.48 (10/ 2026)"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b34c658e79da1f0b87cb66b1","quote":"Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Indemnité de logement indexée : 16,95 EUR (10/2026)"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The new index: the average of the indices of consumer prices for the first two months of the"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"b. increase or decrease with EUROS 0.05 for the boarding allowance."},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-0da968be700c53621d3c56b2","quote":"23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"huis kan terugkeren, moet de werkgever hem naar behoren kost en"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e23","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e24","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de"},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"voor kost en huisvesting per werkdag, van de verplichting voorzien bij"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1eff2d88249700b155883a44","quote":"ouvrable, d'une indemnité de logement et d'une indemnité de nourriture."}],"actor":{"text":"Employer of a PC 124 manual worker working on a site so far from home that daily return is impossible.","evidenceIds":["e1","e10"]},"action":{"text":"An employer that chooses to pay allowances instead of providing board and lodging pays, per working day in the fourth quarter of 2026, a housing allowance of EUR 16.95 and a board allowance of EUR 35.48.","evidenceIds":["e2","e8","e9","e11","e25","e26"]},"conditions":[{"text":"Applies where the worksite is so far from home that daily return is impossible. The employer must then provide proper board and lodging, or can discharge that duty by paying the two allowances per working day (arts. 4 and 5 of agreement 123026/CO/124).","evidenceIds":["e1","e2","e10","e21","e24","e25","e26"]}],"timing":[{"text":"These amounts are for the quarter that starts in October 2026. A new amount can follow at the start of each quarter: base amount x new index (average CPI of the first two months of the preceding quarter) / starting index 100.355, only when the change reaches EUR 0.02 (housing) or EUR 0.05 (board).","evidenceIds":["e8","e9","e5","e6","e7","e12","e13"]},{"text":"Background, not limited to 2026: agreement 123026/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces arts. 4 and 5 as summarised here. The agreement enters into force on 1 July 2014 (art. 8); under art. 32 of the Act of 5 December 1968 the decree takes effect from that date, less than a year before publication, so the rules and base amounts bind all PC 124 employers and manual workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"From October 2026: housing EUR 16.95 and board EUR 35.48 per working day.","evidenceIds":["e8","e9","e11","e26"]},{"text":"Base amounts from 1 July 2014, from which they are indexed: housing EUR 12.47 and board EUR 26.11 per working day ('par jour ouvrable' / 'per werkdag').","evidenceIds":["e3","e4","e22","e23","e24","e25","e26"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The rule itself has no end date and is in lk-0bf95f62-8143-420e-9109-e76652bd6e80 (duty and choice to pay) and lk-a82a0bfb-4ea3-432e-b293-e200488e98bd (base amounts and indexation). For posted workers, for work in the first 12 months of posting, see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48.","The indexed amounts come from the sheet only and were not recomputed from the index figures. The amounts for the first quarter of 2027 are not archived; they stay the same if the index change is below the steps of EUR 0.02 and EUR 0.05.","Update 2026-12-10: the royal decree of 10 April 2015 is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, French and Dutch in two columns) and was read. It settles what the sheet only asserted: the annex has art. 4 (proper board and lodging when the worker cannot return home daily), art. 5 (discharge by a daily housing allowance of EUR 12.47 and a board allowance of EUR 26.11 from 1 July 2014, quarterly indexation on starting index 100.355, thresholds of EUR 0.02 and 0.05) and art. 8 (in force 1 July 2014; replaces chapters XI, XIV, XVI and XVII of agreement 106851). The effective date is an application of art. 32. Sheet error: all three language versions cite the decree as 'R.D. 21/04/2015 - B.O.G. 08/05/2015' (NL 'K.B. 21/04/2015 - B.S. 08/05/2015', FR 'A.R. 21/04/2015 - M.B. 08/05/2015'); the archived Gazette shows a decree of 10 April 2015 published on 29 April 2015. The Dutch sheet (fps-employment-posting-sheet-pc124-nl, passages p-55ce9773d77d610e34e938b9 and p-3b80ce948f736d44c8224c8d) otherwise reads as here. The amendment of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214) adds only a chapter Vbis on code 95 training costs and does not touch arts. 4 and 5. Still open: the indexed amounts for 10/2026 (EUR 16.95 and 35.48) come from the sheet only.","LR5 improvement 2026-12-11: the allowances are due per working day, not per calendar day. The binding text annexed to the royal decree of 10 April 2015 (art. 5) reads 'par jour ouvrable' / 'per werkdag', and the French sheet (p-1eff2d88249700b155883a44) agrees; the English sheet's 'compensation for boarding and housing per day' (e2 passage p-39503ec3858501d21cafc093) is a translation error. Title, action and quantities now say 'per working day'. Which days count as working days is not defined in the passage read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: narrowed to the amounts of the fourth quarter of 2026; the rule and the base amounts are held by the two records named above.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e8","e9","e11","e5"],"note":"The sheet marks the amounts 10/2026 and amounts change at the start of a quarter, so they apply from 1 October 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e5"],"note":"Exclusive: end of the quarter for which the sheet gives the amounts. Amounts are adapted at the start of each quarter; the amounts from 1 January 2027 are not archived."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-fdfbf393a43e7a6c6593fb10 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 7. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
a) Paragraaf 1 wordt vervangen als volgt:
" § 1. Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling."
b) In paragraaf 2 wordt de laatste zin vervangen als volgt:
"Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024."
```

### flexi-job-amendment-act-2026-06-28 p-074b14f11a9ed9ae0afb2693 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 8. In dezelfde wet wordt een artikel 12/2 ingevoegd, luidende:
"Art. 12/2. Met het oog op het verzekeren van veilige arbeidsomstandigheden en het voorkomen van arbeidsongevallen, bezorgen de bevoegde comités van de private en de publieke sector, één jaar na de inwerkingtreding van deze wet aan de minister van Werk en de minister van Sociale Zaken een evaluatie over het gebruik van flexi-jobwerknemers binnen hun sector, onder meer met betrekking tot het aantal door de flexi-jobwerknemers gepresteerde arbeidsuren. Zij kunnen hiervoor onder meer gebruikmaken van de nodige gegevens die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld van de sectoren. Indien bij de opmaak van het rapport vermoedens zijn van ernstige inbreuken op veilige arbeidsomstandigheden, zullen deze voor verder onderzoek overgemaakt worden aan de bevoegde diensten. Tevens zullen de daartoe bevoegde comités van de private en publieke sector in het rapport de nodige aanbevelingen formuleren om veilige arbeidsomstandigheden te waarborgen."
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-c8b92979e91abdcd0887f4cd (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 184. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 16 oktober 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met de volgende zin:
"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.".
```

### programme-act-2023-12-22 p-fe315faefa3700edbf2facb8 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 185. In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1 ingevoegd, luidende "Overleg over de toepassing van de flexi-jobs".
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### flexi-job-amendment-act-2026-06-28 p-6d63e52d6e4c10e7e1cdb7e3 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn."
HOOFDSTUK 4. - Wijzigingen van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### flexi-job-amendment-act-2026-06-28 p-c6f5a0242ba0c52a62d3e73c (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 5. Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:
"Art. 2. § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de bevoegde ministers van de federale of gefedereerde entiteiten. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld in het onderhandelingscomité, dat opgericht werd in uitvoering van Titel III van het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of, voor het geval van de autonome overheidsbedrijven, bedoeld in artikel 1, § 4, 1°, 3° en 4° van de voormelde wet van 21 maart 1991, de paritaire comités in uitvoering van artikel 30 van dezelfde wet of, voor het geval van de NMBS, Infrabel en HR Rail, de Nationale Paritaire Commissie, bedoeld in artikel 115 van de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.
§ 4. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 2, van de voormelde wet van 19 december 1974, kan de voor deze werknemers en werkgevers bevoegde bestuursmacht vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van deze bevoegde bestuursmacht. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld overeenkomstig de regels en procedures voorgeschreven in de toepasselijke regeling van de betrekkingen tussen deze overheid en de vakbonden van haar personeel.
§ 5. De vraag tot uitsluiting of toelating bedoeld in voorgaande paragrafen wordt uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.
§ 6. Onder een gehele of gedeeltelijke uitsluiting of toelating naar de bedrijfstak van werknemers en werkgevers die ressorteren onder de openbare instellingen en diensten met als NACE-code 86.101, 86.102, 86.103, 86.104, 86.109, 86.210, 86.910, 86.920, 86.931, 86.932, 86.933, 86.939, 86.940, 86.951, 86.952, 86.959, 86.991, 86.993, 86.994, 86.995, 86.996, 86.999, 87.101, 87.109, 87.201, 87.202, 87.203, 87.204, 87.205, 87.209, 87.301, 87.302, 87.303, 87.304, 87.309, 87.991, 87.992, 87.999, 88.101, 88.102, 88.103, 88.104, 88.105, 88.106, 88.109, 88.911, 88.912, 88.919, 88.991, 88.992, 88.994 en 88.999, of onder de paritaire comités voor de Gezondheidsinrichtingen en -diensten (PC 330), voor de Vlaamse welzijns- en gezondheidssector (PC 331) of voor de Franstalige en Duitstalige welzijns- en gezondheidssector (PC 332), wordt verstaan het uitsluiten of toelaten van een gehele bedrijfstak, van een deel van een bedrijfstak of van een proportioneel deel van het totale arbeidsvolume bij een werkgever binnen de bedrijfstak.
§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs.
§ 8. Het geheel of gedeeltelijk uitsluiten of het geheel of gedeeltelijke opnieuw toelaten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE-codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;
3° het koninklijk besluit groepeert alle toelatingen en uitsluitingen die het volgende kalenderjaar in werking treden.".
```

### flexi-job-amendment-act-2026-06-28-fr p-fa011d5df092221a5d769d93 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 4. L'article 38, § 5/1, du même Code, inséré par la loi programme du 22 décembre 2023, est remplacé par ce qui suit:
"L'exonération visée au paragraphe 1er, alinéa 1er, 29°, ne s'applique pas aux rémunérations des prestations fournies par les travailleurs qui, par application de l'article 2, §§ 2 à 8, de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale, sont exclus du régime flexi-job visé au chapitre 2 de la même loi et n'ont pas été autorisé à nouveau."
CHAPITRE 4. - Modifications de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale
```

### flexi-job-amendment-act-2026-06-28-fr p-6008674264da69b33a37f904 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. L'article 2 de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale, remplacé par la loi du 25 décembre 2017 et modifié en dernier lieu par la loi du 14 janvier 2026, est remplacé par ce qui suit:
"Art. 2. § 1er. Le présent chapitre s'applique aux travailleurs et aux employeurs qui sont soumis à la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, à l'exception de l'article 1ter, sauf en cas d'exclusion totale ou partielle tel que défini dans le présent article.
§ 2. En ce qui concerne les travailleurs et les employeurs visés au paragraphe 1er qui ressortent de la loi du 5 décembre 1968 sur les conventions collectives de travail et les commissions paritaires, les partenaires sociaux peuvent convenir d'exclure en tout ou en partie l'emploi via flexi-jobs ou de les autoriser à nouveau en tout ou en partie.
L'exclusion ou l'autorisation totale ou partielle se fait par arrêté royal, délibéré en Conseil des ministres, à la demande unanime de la commission ou sous-commission paritaire compétente et à condition que les partenaires sociaux aient conclu une convention collective de travail à ce sujet au niveau de la commission ou sous-commission paritaire.
§ 3. En ce qui concerne les travailleurs et les employeurs visés au paragraphe 1er qui sont énumérés à l'article 1er, § 1er et § 3, 1°, de la loi du 19 décembre 1974 organisant les relations entre les autorités publiques et les syndicats des agents relevant de ces autorités ou à la loi du 21 mars 1991 portant réforme de certaines entreprises publiques économiques, les ministres compétents de l'entité fédérale et des entités fédérées peuvent demander d'exclure en tout ou en partie l'emploi via flexi-jobs ou de les autoriser à nouveau en tout ou en partie.
L'exclusion ou l'autorisation totale ou partielle se fait par arrêté royal, délibéré en Conseil des ministres, à la demande des ministres compétents de l'entité fédérale ou des entités fédérées. La demande n'est prise en considération par le gouvernement fédéral qu'à la condition que la demande a été négocié au préalable au sein du comité de négociation, qui a été institué en application du Titre III de l'arrêté royal du 28 septembre 1984 portant exécution de la loi du 19 décembre 1974 organisant les relations entre les autorités publiques et les syndicats des agents relevant de ces autorités ou, en ce qui concerne les entreprises publiques autonomes visées à l'article 1, § 4, 1°, 3° et 4° de la loi du 21 mars 1991 précitée, les commissions paritaires en a
[... 3880 characters after]
```

### flexi-job-amendment-act-2026-06-28-fr p-07b6008f6f9431ce412c520d (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 6. A l'article 4, de la même loi, modifié en dernier lieu par la loi du 22 décembre 2023, les modifications suivantes sont apportées:
a) Dans le texte français du paragraphe 1er, alinéa 1er, les mots "travailleur salarié" sont chaque fois remplacés par le mot "travailleur";
b) Le paragraphe 1er, alinéa 1er, a), est complété par la phrase suivante:
"Cette condition ne s'applique pas aux intérimaires dans la mesure où l'entreprise de travail intérimaire ne les met pas à la disposition du même utilisateur en tant qu'intérimaire et en tant que travailleur exerçant un flexi-job.";
c) Dans le paragraphe 1er, un alinéa rédigé comme suit est inséré entre les alinéas 1er et 2:
"La disposition prévue à l'alinéa 1er, e), n'est pas applicable si le travailleur qui est occupé auprès d'une entreprise affiliée a déjà un emploi régulier à temps plein auprès de cette entreprise affiliée ou auprès d'une ou plusieurs autres entreprises affiliées ou non.";
d) Dans le paragraphe 3, les mots "T-2" sont remplacés par le mot "T".
```

### flexi-job-amendment-act-2026-06-28 p-79157afd5e9b7db46ba5f6a2 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 3. In artikel 38, § 1, eerste lid, 29°, Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 18 december 2025, worden de woorden "eerste tot vijfde lid," opgeheven.
```

### fod-waso-flexi-job-contract p-7148357db7f06282180cde17 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Wat is een flexi-jobarbeidsovereenkomst?
Een flexi-jobarbeidsovereenkomst is een overeenkomst waarbij een werknemer zich verbindt een bijkomende job uit te oefenen voor een werkgever op voorwaarde dat deze werknemer reeds tewerkgesteld is bij één of meerdere andere werkgever(s) ten belope van 4/5e van een voltijdse job. Deze voorwaarde is niet van toepassing wanneer de werknemer met een flexi-job gepensioneerd is.
Zoals hierboven reeds vermeld, zijn op de flexi-jobarbeidsovereenkomst een aantal van het algemene arbeidsrecht afwijkende regels van toepassing, die hieronder toegelicht worden.
```

### fod-waso-flexi-job-contract p-a23911c037ba3c8ee0e6a138 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke werkgevers kunnen een flexi-jobarbeidsovereenkomst sluiten?
Vanaf 1 juli 2026 werd het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. De mogelijkheid bestaat evenwel voor de sectoren (of de bevoegde overheden in de publieke sector) om een gehele of gedeeltelijke uitsluiting te vragen. Daarnaast dient rekening te worden gehouden met bepaalde regels voor de toegang tot beschermde beroepen.
Er is tevens een algemene uitsluiting voorzien voor:
tewerkstellingen zoals omschreven in de wet van 3 mei 2024 (sekswerk)
artistieke, artistiek-technische en artistiek-ondersteunende functies
Daarnaast kunnen bepaalde sectoren of categorieën van werkgevers geheel of gedeeltelijk uitgesloten zijn. Voor actuele informatie over het toepassingsgebied van het stelsel van de flexi-jobs kan verwezen worden naar de administratieve instructies van de RSZ. Verdere inlichtingen kunnen bekomen worden bij de bevoegde administraties, m.n. de FOD Sociale Zekerheid of de RSZ.
```

### fod-waso-flexi-job-contract p-b8f789237b07cf1cb8cb899f (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke werknemers kunnen een flexi-jobarbeidsovereenkomst sluiten?
Zowel werknemers als gepensioneerden kunnen onder bepaalde voorwaarden een flexi-jobarbeidsovereenkomst sluiten. Voor werknemers gelden volgende voorwaarden:
Basisvoorwaarde (in kwartaal T-3):
Een tewerkstelling hebben die minimaal gelijk is aan 4/5e van een voltijdse job bij één of meerdere andere werkgever(s) gedurende het referentiekwartaal T-3.
Om een flexi-jobarbeidsovereenkomst te sluiten moet de werknemer een tewerkstelling hebben die minimaal gelijk is aan 4/5e van een voltijdse job bij één of meerdere andere werkgever(s) gedurende het derde kwartaal dat de flexi-job voorafgaat (referentiekwartaal : T-3).
Bijvoorbeeld, een werknemer beslist om een flexi-job uit te oefenen bij een werkgever die ressorteert onder één van de toegelaten sectoren, vanaf de maand juli 2023 (derde kwartaal van 2023). De werknemer zal enkel kunnen tewerkgesteld worden met een flexi-jobarbeidsovereenkomst wanneer hij minimaal 4/5e van een voltijdse job gewerkt heeft bij een andere werkgever gedurende het vierde kwartaal van 2022 (de maanden oktober, november en december 2022).
Om te bepalen of er een 4/5e tewerkstelling was gedurende het referentiekwartaal T-3, wordt rekening gehouden met alle door de werkgever betaalde periodes, evenals met een bepaald aantal limitatief opgesomde niet door de werkgever betaalde periodes van schorsing van de uitvoering van de arbeidsovereenkomst. Een bepaald aantal prestaties worden uitdrukkelijk uitgesloten.
Bijkomende voorwaarden (in kwartaal T):
De werknemer mag gedurende dezelfde periode:
geen flexi-job uitoefenen bij de werkgever bij wie hij reeds is tewerkgesteld in het kader van een andere (contractuele of statutaire) arbeidsrelatie; deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.
geen flexi-job uitoefenen binnen een onderneming die verbonden is met een vennootschap waar de werknemer een arbeidsovereenkomst heeft voor een tewerkstelling van 4/5e of meer van een voltijdse tewerkstelling van een referentiepersoon van de sector; deze voorwaarde is niet van toepassing als deze werknemers reeds bij één of meer andere al dan niet verbonden ondernemingen voltijds tewerkgesteld zijn.
geen flexi-job uitoefenen via een uitzendkantoor bij een gebruiker waar hij reeds tewerkgesteld is met een gewone arbeidsovereenkomst.
zich niet bevinden in een opzeggingstermijn of in een periode gedekt door een verbrekingsvergoeding of een ontslagcompensatievergoeding ten laste van de werkgever bij wie hij de flexi-job uitoefent.
Werknemers die hun arbeidsvolume verlagen van een voltijdse tewerkstelling in (T-4) naar 4/5 in (T-3), mogen gedurende 2 kwartalen (T) en (T+1) geen flexi-job uitoefenen.
Daarnaast moet er een systeem van toepassing zijn dat al de prestaties van de flexi-jobwerknemer registreert en bijhoudt. Op dit vlak voorziet de regelgeving verschillende mogelijkheden.
Voor meer informatie over voormelde voorwaarden om een flexi-job uit te oefenen kan verwezen worden naar de administratieve instructies van de RSZ. Verdere inlichtingen kunnen bekomen worden bij de bevoegde administraties, m.n. de FOD Sociale Zekerheid of de RSZ.
```

### fod-waso-flexi-job-contract p-fc929c8e20320e1c90ae2658 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke afwijkende bepalingen zijn van toepassing in het arbeidsrecht?
In het kader van een flexi-job moeten twee overeenkomsten gesloten worden: een voorafgaandelijke raamovereenkomst en een flexi-jobarbeidsovereenkomst. Na het sluiten van de raamovereenkomst wordt een flexi-jobarbeidsovereenkomst gesloten voor elke tewerkstelling van de werknemer.
```

### rsz-dmfa-flexi-scope p-c4667aa2aa34afeee11a7ada (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Toepassingsgebied en beperkingen
```

### rsz-dmfa-flexi-scope p-360445ae29d66f378a6bf956 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Werkgevers
Alle werkgevers uit de horecasector en de uitzendkantoren voor de werknemers die ze ter beschikking stellen van een gebruiker uit de horeca, kunnen van dit systeem gebruik maken. Sinds de introductie van de flexitewerkstelling eind 2015, werd het toepassingsgebied geleidelijk verder uitgebreid.
Vanaf 1 juli 2026 wordt het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. Een beperkt aantal sectoren of activiteiten blijft echter uitgesloten.
Flexi-jobs zijn dus ook mogelijk in de dienstenchequesector, maar alleen tijdens de eerste 3 maanden na de eerste Dimona-aangifte bij de onderneming. Daarna kan een verdere tewerkstelling enkel met een gewone arbeidsovereenkomst van onbepaalde duur met de klassieke socialezekerheidsbijdragen.
```

### rsz-dmfa-flexi-scope p-db705241c5996aa45b0ad458 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Opt-out en opt-in
De sectoren behouden de mogelijkheid om een gehele of gedeeltelijke uitsluiting te vragen en nadien opnieuw een gehele of gedeeltelijke toelating.
Voor de private sector blijven de bestaande modaliteiten ongewijzigd:
De vraag tot uitsluiting uit of toelating tot het systeem van de flexi-jobs moet uiterlijk op 30 september aan de RSZ tegen ontvangstbevestiging worden overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.
Tot uiterlijk 31 augustus 2026 kunnen via een koninklijk besluit de gedeeltelijke toelatingen worden omgevormd tot gedeeltelijke uitsluitingen en bestaande gehele of gedeeltelijke uitsluitingen worden behouden.
Verzoeken van ondernemingen tot wijziging van het toepassingsgebied dienen te worden gericht aan de betrokken sectoren.
Voor de publieke sector wordt daarentegen een specifieke regeling ingevoerd:
Voor de klassieke overheidsdiensten en publiekrechtelijke instellingen bedoeld in artikel 1, §1 en §3, 1° van de wet van 19 december 1974, alsook voor de betrokken autonome overheidsbedrijven, kan een dergelijke uitsluiting worden gevraagd door de bevoegde minister(s). De vraag moet vooraf worden besproken binnen het bevoegde onderhandelingscomité met de representatieve vakorganisaties. Pas na dit voorafgaand sociaal overleg kan de federale overheid de aanvraag in overweging nemen. Een uitsluiting of herinvoering van flexi-jobs wordt vervolgens vastgesteld bij een in Ministerraad overlegd koninklijk besluit.
Voor de overheidsdiensten en instellingen die vallen onder artikel 1, § 2, van de wet van 19 december 1974 geldt een gelijkaardige regeling. In dat geval kan de bevoegde bestuursmacht verzoeken om flexi-jobs geheel of gedeeltelijk uit te sluiten of opnieuw toe te laten. Ook hier is voorafgaand overleg met de vakorganisaties vereist overeenkomstig de toepasselijke regels inzake syndicale betrekkingen. De uiteindelijke beslissing wordt eveneens genomen bij een in Ministerraad overlegd koninklijk besluit.
```

### rsz-dmfa-flexi-scope p-b89e5a0d356db49b73c46d42 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Criteria:
Het toepassingsgebied van de uitsluitingen (opt-out) en toelatingen (opt-in) moet in het koninklijk besluit worden omschreven op basis van door de RSZ controleerbare criteria:
paritair comité of paritair subcomité
werkgeverscategorie
NACE-code van de hoofdactiviteit
andere controleerbare criteria te overleggen met de RSZ
komen dus o.a. niet in aanmerking als uitzondering voor een gedeeltelijke opt-out:
anciënniteits- en ervaringsvoorwaarden in de sector
situaties met uitzonderlijke werktoename
aanwervingsproblemen op de reguliere arbeidsmarkt.
Voortaan is het ook mogelijk het arbeidsvolume aan flexitewerkstellingen te beperken tot een maximumpercentage van het totale arbeidsvolume, maar enkel voor de publieke en private welzijns- en gezondheidssector, met inbegrip van de kinderopvang:
Gezondheidsinrichtingen en -diensten (PC 330)
Vlaamse welzijns- en gezondheidssector (PC 331)
Franstalige en Duitstalige welzijns- en gezondheidssector (PC 332)
openbare instellingen en diensten met NACE-codes 86.101, 86.102, 86.103, 86.104, 86.109, 86.210, 86.910, 86.920, 86.931, 86.932, 86.933, 86.939, 86.940, 86.951, 86.952, 86.959, 86.991, 86.993, 86.994, 86.995, 86.996, 86.999, 87.101, 87.109, 87.201, 87.202, 87.203, 87.204, 87.205, 87.209, 87.301, 87.302, 87.303, 87.304, 87.309, 87.991, 87.992, 87.999, 88.101, 88.102, 88.103, 88.104, 88.105, 88.106, 88.109, 88.911, 88.912, 88.919, 88.991, 88.992, 88.994 en 88.999
NACE-codes
86.101 - Algemene ziekenhuizen, m.u.v. geriatrische en gespecialiseerde ziekenhuizen
86.102 - Geriatrische ziekenhuizen
86.103 - Gespecialiseerde ziekenhuizen
86.104 - Psychiatrische ziekenhuizen
```

### rsz-dmfa-flexi-scope p-9a308c5acea8b3510aa09e02 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
86.109 - Overige hospitalisatiediensten
86.210 - Huisartspraktijken
86.910 - Medische beeldvorming en medische laboratoria
86.920 - Patiëntenvervoer per ambulance
86.931 – Activiteiten op het gebied van psychologie
86.932 - Activiteiten op het gebied van psychotherapie
86.933 - Activiteiten van centra voor geestelijke gezondheidszorg
86.939 – Andere activiteiten op het gebied van geestelijke gezondheidszorg
86.940 - Verpleegkundigen en verloskundigen
86.951 - Kinesitherapie
86.952 - Ergotherapie
86.959 - Andere ambulante revalidatieactiviteiten
86.991 - Mondzorg, m.u.v. tandartsactiviteiten
86.993 - Oogzorg
86.994 - Voetzorg en voetproblematiek
86.995 - Voedingsactiviteiten
86.996 - Logopedie
86.999 - Overige activiteiten menselijke gezondheidszorg, n.e.g.
87.101 - Rust- en verzorgingstehuizen
87.109 - Overige verpleeginstellingen met huisvesting
```

### rsz-dmfa-flexi-scope p-ff6d88289049ddd57931dc16 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
e-Gov 3.0 Flexi-jobs Fonds Sociale Maribel van de overheidssector Werkgevers en de RSZ Beveiligde toegang
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ's Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionelen International
Nederlands
Français Deutsch
Zijbalk tonen/verbergen
```

### rsz-dmfa-flexi-scope p-bf42e845795e588c17b7dfc4 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Instructies 2026/4
Kwartaal
2026/42026/32026/22026/12025/42025/32025/22025/12024/42024/32024/22024/12023/42023/32023/22023/12022/42022/32022/22022/12021/42021/32021/22021/12020/42020/32020/22020/12019/42019/32019/22019/12018/42018/32018/22018/12017/42017/32017/22017/12016/42016/32016/22016/12015/42015/32015/22015/12014/42014/32014/22014/12013/42013/32013/22013/12012/42012/32012/22012/12011/42011/32011/22011/12010/4
Go!
Zoeken 2026/4
Go!
De werkgevers
Omschrijving en inningsstelsel
KBO-nummer en vestigingseenheid
KBO-nummer
Vestigingseenheid
RSZ en KBO
Aansluiting en schrapping
NIeuwe werkgever
Geen personeel meer
Opnieuw werkgever
Inlichtingen
Mandatarissen
Omschrijving
Sociale secretariaten en dienstverrichters
```

### rsz-dmfa-flexi-scope p-298d563123627eabaf6d1f93 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Mandaat
Werkgeversrepertorium
De personen
Algemene regels
Specifieke gevallen
Flexi-jobbers
Uitzendkrachten
Studenten
Geneesheren in opleiding
Bursalen
Leerlingen
Stagiairs
Personen met een arbeidshandicap of een psychosociale beperking
Jongeren
Sporters
Socioculturele sector en sport
Kunstenaars
Huisarbeiders
Personenvervoerders
Goederenvervoerders
```

### chamber-doc-56-1526-001-flexi-job-bill p-d205a8479b657bcc6e9e69b2 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
dat de uitbreiding ervan tot de gehele publieke sector geen l’extension de ce régime à l’ensemble du secteur public ne
afbreuk doet aan de bijzondere voorwaarden die gelden om porte pas atteinte aux conditions particulières applicables pour
een beroep te kunnen doen op contractuele tewerkstelling pouvoir recourir à l’emploi contractuel au sein de ce secteur44.
binnen die sector.44 De gemachtigde stelde voor om dat in de Le délégué a proposé de préciser ce point dans l’exposé des
memorie van toelichting te verduidelijken, evenals de nood- motifs, ainsi que la nécessité de prendre en considération le
zaak om de rechtspositieregeling en de bestaande wetgeving statut juridique et la législation existante en matière d’accès
inzake de toegang tot en uitoefening van de betreffende aux fonctions concernées et d’exercice de celles-ci, comme
functies in acht te nemen, zoals bijvoorbeeld met betrekking par exemple en ce qui concerne les incompatibilités.
tot onverenigbaarheden.
Het is niet zinvol om de regeling van de flexi-jobs principieel Il n’est pas judicieux d’étendre en principe le régime des
uit te breiden tot functies die zich sowieso slechts lenen tot flexi-jobs à des fonctions qui ne se prêtent de toute façon
statutaire tewerkstelling. Dat geldt alvast voor verschillende qu’à un emploi statutaire. Cela s’applique d’ores et déjà à
van de functies bedoeld in artikel 1, § 2, van de wet van plusieurs des fonctions visées à l’article 1er, § 2, de la loi du
19 december 1974. Ter wille van de rechtszekerheid is het 19 décembre 1974. Dans un souci de sécurité juridique, il
wenselijk dat de wetgever dergelijke functies zelf van het est souhaitable que le législateur exclue lui-même de telles
toepassingsgebied van de regeling uitsluit, in plaats van in het fonctions du champ d’application du régime, plutôt que de
ontworpen artikel 2, §§ 3 en 4, van de wet van 16 november ne prévoir que la possibilité d’une exclusion à l’article 2, §§ 3
2015 slechts in de mogelijkheid van een uitsluiting te voorzien. et 4, en projet, de la loi du 16 novembre 2015.
17. Gevraagd wat wordt bedoeld met de “bevoegde be- 17. À la question de savoir ce que l’on entend par “l’auto-
stuursmacht” van wie naar luid van het ontworpen artikel 2, rité administrative compétente” dont émane, aux termes
```

### chamber-doc-56-1526-001-flexi-job-bill p-402f4fc8e31602263e1fe3ce (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
§ 4, van de wet van 16 november 2015 een verzoek tot gehele de l’article 2, § 4, en projet, de la loi du 16 novembre 2015,
of gedeeltelijke uitsluiting van (of hernieuwde toelating tot) une demande d’exclusion totale ou partielle du régime (ou
de regeling uitgaat wanneer het werknemers en werkgevers de réadmission à celui-ci) lorsqu’il s’agit de travailleurs et
betreft die opgenomen zijn in artikel 1, § 2, van de wet van d’employeurs visés à l’article 1er, § 2, de la loi du 19 décembre
19 december 1974, antwoordde de gemachtigde: 1974, le délégué a répondu ce qui suit:
“Met bevoegde bestuursmacht wordt bedoeld de politiek “Met bevoegde bestuursmacht wordt bedoeld de politiek
bevoegde bestuursmacht. De term ‘bestuursmacht’ is geko- bevoegde bestuursmacht. De term ‘bestuursmacht’ is geko-
zen omdat het niet alleen om personeel gaat dat onder de zen omdat het niet alleen om personeel gaat dat onder de
uitvoerende macht valt, maar ook om personeel dat onder de uitvoerende macht valt, maar ook om personeel dat onder de
wetgevende en rechterlijke macht valt.” wetgevende en rechterlijke macht valt”.
Dat neemt niet weg dat voldoende zeker moet vaststaan Il n’en demeure pas moins qu’il faut établir avec suffisamment
welke “bestuursmacht” bevoegd is om de vraag in kwestie de certitude quelle “autorité administrative” est compétente
te stellen. Minstens dient in de memorie van toelichting voor pour faire la demande en question. Il convient à tout le moins
elk van de categorieën onder artikel 1, § 2, van de wet van d’indiquer dans l’exposé des motifs de qui il s’agit pour cha-
19 december 1974 aangegeven te worden om wie het gaat. cune des catégories mentionnées à l’article 1er, § 2, de la loi
Daarbij is overigens ook rekening te houden met opmerkingen du 19 décembre 1974. À cet égard, il conviendra par ailleurs
15.2 en 16. de tenir compte également des observations 15.2 et 16.
18. Gevraagd of de uiterlijke datum van 30 september voor 18. À la question de savoir si la date limite du 30 sep-
de indiening van de vraag tot uitsluiting of hernieuwde toelating tembre pour l’introduction de la demande d’exclusion ou de
in het ontworpen artikel 2, § 5, van de wet van 16 november réadmission, prévue à l’article 2, § 5, en projet, de la loi du
```

### chamber-doc-56-1526-001-flexi-job-bill p-dd7c54d9d43c96410da25f0b (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
2015 een termijn van orde betreft, antwoordde de gemachtigde: 16 novembre 2015, est un délai d’ordre, le délégué a répondu:
44
Zie met name artikel 4 § 1, van de wet van 22 juli 1993 ‘houdende 44
Voir notamment l’article 4, § 1er, de la loi du 22 juillet 1993 ‘portant
bepaalde maatregelen inzake ambtenarenzaken’ en artikel 29, certaines mesures en matière de fonction publique’ et l’article 29,
```

### chamber-doc-56-1526-001-flexi-job-bill p-074a1167b9357cd31c5bece3 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
§ 1, van de wet van 21 maart 1991. § 1er, de la loi du 21 mars 1991.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
54 DOC 56 1526/001
“De resterende tijd is nodig om de procedure van de re- “De resterende tijd is nodig om de procedure van de redactie
dactie tot de publicatie van het betreffende KB te kunnen tot de publicatie van het betreffende KB te kunnen doorlopen.
doorlopen. Een lichte overschrijding van de termijn leidt dus Een lichte overschrijding van de termijn leidt dus niet auto-
niet automatisch tot uitsluiting. Indien de aanvraag nog kan matisch tot uitsluiting. Indien de aanvraag nog kan worden
worden verwerkt, doen we dit.” verwerkt, doen we dit”.
19. Luidens het ontworpen artikel 2, § 6, van de wet van 19. Selon l’article 2, § 6, en projet, de la loi du 16 novembre
16 november 2015 is het mogelijk om, voor de sectoren van 2015, il est possible, pour les secteurs de l’accueil d’enfants et
de kinderopvang en de publieke en private gezondheid, te de la santé publique et privée, de préciser que l’exclusion du
bepalen dat de uitsluiting van (of hernieuwde toelating tot) champ d’application du régime (ou l’autorisation d’y accéder
het toepassingsgebied van de regeling betrekking heeft op à nouveau) concerne “une partie proportionnelle du volume
“een proportioneel deel van het totale arbeidsvolume bij een total d’emploi d’un employeur de la branche d’activité”. Invité à
werkgever binnen de bedrijfstak”. Gevraagd naar de ver- justifier la limitation de cette possibilité aux secteurs précités,
antwoording voor de beperking van die mogelijkheid tot de le délégué a répondu ce qui suit:
genoemde sectoren, antwoordde de gemachtigde:
“Deze mogelijkheid is op heden al voorzien voor de sector “Deze mogelijkheid is op heden al voorzien voor de sector
van de kinderopvang en wordt door het wetsontwerp uitgebreid van de kinderopvang en wordt door het wetsontwerp uitgebreid
naar de volledige private en publieke gezondheidssector, naar de volledige private en publieke gezondheidssector,
```

### chamber-doc-56-1526-001-flexi-job-bill p-323c783c06d6c4f1ec893b8a (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
met inbegrip van de kinderopvangsector. Deze mogelijkheid met inbegrip van de kinderopvangsector. Deze mogelijkheid
is ingevoegd in navolging van het advies van de NAR. De is ingevoegd in navolging van het advies van de NAR. De
vraag hiertoe is ook enkel gesteld door de gezondheidssector. vraag hiertoe is ook enkel gesteld door de gezondheidssector.
In de gezondheidssector is het noodzakelijk dat er in piek- In de gezondheidssector is het noodzakelijk dat er in piek-
momenten een flexi-jobwerknemer ingezet kan worden. momenten een flexi-jobwerknemer ingezet kan worden.
Anderzijds zorgt de beperking tot een proportioneel deel van Anderzijds zorgt de beperking tot een proportioneel deel van
het arbeidsvolume bij de werkgever ervoor dat de basiszorg het arbeidsvolume bij de werkgever ervoor dat de basiszorg
verzekerd wordt door reguliere werknemers.” verzekerd wordt door reguliere werknemers”.
In zoverre deze mogelijkheid bedoeld is als waarborg voor Dans la mesure où cette possibilité est destinée à garantir
de kwaliteit van de verrichte activiteiten, rijst de vraag of die la qualité des activités exercées, la question se pose de savoir
verantwoording ook niet opgaat voor andere sectoren. De si cette justification ne s’applique pas également à d’autres
stellers van het voorontwerp doen er dus goed aan een beter secteurs. Les auteurs de l’avant-projet seraient donc bien
uitgewerkte verantwoording in de memorie van toelichting op avisés d’intégrer une justification mieux circonstanciée dans
te nemen, dan wel deze mogelijkheid niet te beperken tot de l’exposé des motifs, ou de ne pas limiter cette possibilité aux
voormelde sectoren. secteurs précités.
20. Het ontworpen artikel 2, § 8, 2°, van de wet van 16 no- 20. L’article 2, § 8, 2°, en projet, de la loi du 16 novembre
vember 2015 bepaalt dat een koninklijk besluit strekkende tot 2015 dispose qu’un arrêté royal visant à exclure des branches
de uitsluiting van bedrijfstakken van (of hernieuwde toelating d’activité du régime (ou à les y réadmettre) entre en vigueur
tot) de regeling in werking treedt op 1 januari “van het volgende le 1er janvier “de l’année civile suivante”. Le délégué a précisé
kalenderjaar”. De gemachtigde verduidelijkte dat het gaat om qu’il s’agit de l’année civile suivant la demande à cet effet. Il
```

### liantis-flexi-job-sector-exclusions p-a64cb4ac99c9a9123b0b9c69 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
```

### liantis-flexi-job-sector-exclusions p-deb2cae32b43a721a85a259f (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
Sinds 1 juli 2026 zijn flexi-jobs mogelijk in alle sectoren. Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit.
2 minuten leestijd 02 oktober 2026
Nadat sectoren hierover een sectorale cao sloten, moeten deze volledige of gedeeltelijke uitsluitingen worden vastgesteld bij koninklijk besluit. Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces.
Op basis van de informatie waarover we vandaag beschikken, zou het koninklijk besluit vermelden dat flexi-jobs in de schoonmaaksector (PC 121) enkel nog mogelijk zijn voor gepensioneerden. Zolang het koninklijk besluit niet gepubliceerd is, kan de RSZ de uitsluiting niet controleren.
Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren, ook al zijn er hierover in bepaalde sectoren al afspraken gemaakt in een sectoraal akkoord of cao. Hoewel de RSZ deze uitsluiting of beperking niet kan controleren en flexi-jobs dus zal aanvaarden, moet je deze akkoorden of cao’s in principe wel naleven. De vraag is of de inspectie toezicht sociale wetten een werkgever zal sanctioneren als hij of zij flexi-jobwerknemers tewerkstelt als die uitsluiting enkel in een cao en niet expliciet in het KB is opgenomen.
Meer info over de tewerkstelling van flexi-jobs vind je hier.
```

### liantis-flexi-job-sector-exclusions p-c85733714548a265aab1e442 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### flexi-job-amendment-act-2026-06-28 p-4eff45fa94dc893726873988 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 13. Een jaar na de inwerkingtreding van deze wet vindt voor de volledige private en publieke sector een evaluatie van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken plaats. Deze evaluatie heeft tot doel om na te gaan in welke functies en voor welk arbeidsvolume flexi-jobwerknemers tewerkgesteld worden, of het systeem van de flexi-jobs haar doelstellingen bereikt en wat de impact ervan is, met name op de begroting van de sociale zekerheid, de publieke inkomsten en uitgaven, de evolutie en de structuur van de tewerkstelling, de evolutie van de tewerkstellingsbreuk van de vaste werknemers in de onderneming, alsook de arbeidspieken, de arbeidsmarktkrapte en de gezondheid van de werknemers. De analyses voor deze evaluatie worden uitgevoerd door het Federaal Planbureau, de Rijksdienst voor sociale zekerheid en de FOD Financiën. De analyse wordt overgemaakt aan de Nationale Arbeidsraad en Comité A, die elk voor de sectoren die onder hun bevoegdheid ressorteren, een finaal rapport als advies aan de regering opmaken ten laatste 18 maanden na de inwerkingtreding van deze wet.
Na deze eerste evaluatie zullen jaarlijkse opvolgevaluaties plaatsvinden.
HOOFDSTUK 7. - Overgangsbepalingen
```

### flexi-job-amendment-act-2026-06-28 p-6c98ee97b849e4e100b44a4d (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 14. Voor het jaar 2026 is een gehele of gedeeltelijke uitsluiting of toelating van sectoren mogelijk op kwartaalbasis.
```

### flexi-job-amendment-act-2026-06-28 p-d8bf1fc0357583b71a5cc000 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 15. In afwijking van de nadere regels voor toelating en uitsluiting uit het toepassingsgebied, bepaald bij artikel 2, § 2 tot en met 6, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, zoals gewijzigd bij de huidige wet, kan de Koning, bij in Ministerraad overlegd besluit en tot uiterlijk 31 augustus 2026:
1° gedeeltelijke toelatingen zoals ze voorkwamen in het koninklijk besluit van 18 april 2024 tot uitvoering van artikel 2, §§ 1 en 2, van de voormelde wet van 16 november 2015, met betrekking tot het toepassingsgebied van de flexi-jobs, wijzigen in gedeeltelijke uitsluitingen van sectorale activiteiten die niet onder deze gedeeltelijke toelatingen vielen;
2° gehele of gedeeltelijke uitsluitingen zoals ze voorkwamen in hetzelfde besluit behouden.
```

### flexi-job-scope-royal-decree-2026-08-30 p-c0b328941813338028eb2e5a (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Tekst
HOOFDSTUK 1. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de privésector
```

### flexi-job-scope-royal-decree-2026-08-30 p-00a79072881f01be5483358c (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Artikel 1. Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken:
1° de dienstboden en hun werkgevers zoals bepaald in artikel 2, tweede en derde lid, van het koninklijk besluit van 1 juni 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden, die deel uitmaken van het paritair comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden (PC 323);
2° het paritair comité voor de begrafenisondernemers (PC 320), met uitzondering van de handarbeiders die activiteiten uitoefenen zoals bedoeld in artikel 2/4, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° het paritair comité voor de landbouw (PC 144);
4° het paritair comité voor het tuinbouwbedrijf (PC 145), met uitzondering van de in artikel 1, § 1, van het koninklijk besluit van 17 maart 1972 tot oprichting van sommige paritaire comités en tot vaststelling van de benaming en de bevoegdheid ervan bedoelde werknemers en werkgevers van het tuinbouwbedrijf waarvan de activiteit bestaat uit:
a) het aanleggen en/of onderhouden van parken, tuinen, sportterreinen, recreatieterreinen, groene zones, begraafplaatsen, met inbegrip van begraafplaatsen van vreemde militairen in België;
b) het aanleggen en/of onderhouden in eigen beheer van parken, tuinen, sportterreinen, recreatieterreinen of groene zones, wanneer de werklieden van de onderneming hoofdzakelijk aan deze activiteiten zijn tewerkgesteld;
5° het paritair comité voor de zeevisserij (PC 143), met uitzondering van het walpersoneel tewerkgesteld bij werkgevers onder de werkgeverscategorie 019 en het personeel van de pakhuizen tewerkgesteld bij werkgevers onder de werkgeverscategorie 086.
HOOFDSTUK 2. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de publieke sector
```

### flexi-job-scope-royal-decree-2026-08-30 p-e0dd85a907d3aa755f5684bf (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 2. Van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken worden uitgesloten:
1° werknemers en werkgevers die onder de in de volgende zin bedoelde sectoren ressorteren, voor zover het hierna genoemde toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden. Het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bij de werkgever die ressorteert onder het paritair comité voor de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91), en bij de werkgever die niet ressorteert onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités met als hoofdactiviteit kinderopvang (NACE 88.91) en die gevestigd is in het Nederlandse taalgebied of afhangt van de Vlaamse Gemeenschap op het grondgebied van het tweetalige gebied Brussel Hoofdstad, mag maximaal 20 procent van het totaal jaarlijks arbeidsvolume gepresteerd door alle werknemers bij die werkgever bedragen. Voor de toepassing van deze bepaling wordt onder het totaal jaarlijks arbeidsvolume verstaan: de som van de "µ (glob)'s", van alle bij dezelfde werkgever in dienst zijnde werknemers, voor alle kwartalen van een kalenderjaar. Onder de "µ (glob)" wordt verstaan de µ (glob) zoals gedefinieerd in artikel 2, 2°, h), van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, eveneens toegepast op de prestaties geleverd in het kader van de in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken bedoelde flexi-job-arbeidsovereenkomst.
HOOFDSTUK 3. - Slotbepalingen
```

### rsz-dmfa-flexi-scope p-def10e3e03c60e253fc4498f (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Functie-uitsluitingen
De artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald door de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;
een tewerkstelling zoals omschreven in de wet van 3 mei 2024.
```

### rsz-dmfa-flexi-scope p-370723642dec6a3e1d4aba54 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)
Dienstboden (PC 323 - werkgeverscategorie 037)
Begrafenisondernemers (PC 320 - werkgeverscategorie 320), met uitzondering van de arbeiders die activiteiten zoals die van een gelegenheidswerknemer uitoefenen (en die met de notie ‘E’ worden aangegeven in de zone ‘Extra’ in ‘Tewerkstelling – Inlichtingen’).
PC 144 (landbouw - werkgeverscategorieën 193 en 293)
PC 145 (tuinbouw), met uitzondering van aanleg en/of onderhoud van parken en tuinen. Concreet zijn de werkgeverscategorieën 194, 494 en 594 uitgesloten.
PC 143 (zeevisserij), met uitzondering van het walpersoneel onder werkgeverscategorie 019 en het personeel van de pakhuizen onder werkgeverscategorie 086. De tewerkstelling van flexi-arbeiders is niet mogelijk in de werkgeverscategorie 186 (visveilingen).
```

### rsz-dmfa-flexi-scope p-911fa25ed8f1c1f0e3be4805 (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Uitsluitingen van de flexi-jobregeling wanneer een toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden
de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91)
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
werkgevers die niet onder de wet van 5 december 1968 vallen met als hoofdactiviteit kinderopvang (NACE 88.91), gevestigd in Vlaanderen of afhangend van de Vlaamse gemeenschap en gevestigd in het Brussels Hoofdstedelijke Gewest
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt eveneens maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
onder het totaal jaarlijks arbeidsvolume wordt verstaan: de som van de 'µ (glob)'s' van alle werknemers die bij dezelfde werkgever in dienst zijn, voor alle kwartalen van een kalenderjaar, met inbegrip van de prestaties als flexi-jobber; die 20 % wordt dan getoetst aan:
{µflexi (kw 1 + kw 2 + kw 3 + kw 4)} / {(µflexi (kw 1 + kw 2 + kw 3 + kw 4) + µgewone werknemers (kw 1 + kw 2 + kw 3 + kw 4)} =< 0,20.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### flexi-job-scope-royal-decree-2026-08-30 p-06c0cf11838503d22d364829 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 3. Dit besluit treedt in werking op 1 juli 2026.
```

### flexi-job-scope-royal-decree-2026-08-30 p-1acae199663bcc13ec02e9b9 (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### news-flexi-job-scope-2026-06-22 p-f85f7a146ad51b701c895a7e (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
1/2
22 jun 2026 -14:38
Hoort bij Ministerraad van 20 juni 2026
Wijzigingen inzake het toepassingsgebied van de ﬂexi-jobs
De ministerraad keurt op voorstel van minister van Werk David Clarinval en minister van Sociale
Zaken Frank Vandenbroucke een ontwerp van koninklijk besluit goed ter bepaling van het
toepassingsgebied van de ﬂexi-jobs.
Het voorontwerp houdende diverse bepalingen inzake ﬂexi-jobs voorziet onder meer in de opheﬃng van
het koninklijk besluit van 18 april 2026 tot uitvoering van artikel 2, §§ 1 en 2, van de wet van 16 november
2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de
ﬂexi-jobs, op 1 juli 2026.
Er werd een delegatie aan de regering gegeven om het bestaande toepassingsgebied voor de uitoefening
van ﬂexi-jobs te bestendigen voor de sectoren die opgenomen zijn in het vermelde koninklijk besluit. Ze
kan daarbij tot uiterlijk 31 augustus 2026 de gedeeltelijke toelatingen omvormen tot gedeeltelijke
uitsluitingen en de gehele of gedeeltelijke uitsluitingen zoals ze voorkwamen in het koninklijk besluit
behouden.
Het huidige ontwerp van koninklijk besluit voert deze delegatie uit voor de sectoren die aangaven dat ze
de geldende regeling voor ﬂexi-jobs in hun sector wensen te behouden. De andere sectoren die
opgenomen zijn in het koninklijk besluit van 18 april van 2024 en de regeling omtrent de ﬂexi-jobs niet
wensten te behouden, zullen na de uitbreiding van de ﬂexi-jobs naar alle sectoren ingevolge het
```

### news-flexi-job-scope-2026-06-22 p-cab3707f2a4dbc3f0b087ef7 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
voorontwerp van wet geheel onder het toepassingsgebied ressorteren.
Het ontwerp wordt ter advies voorgelegd aan de Raad van State.
Ontwerp van koninklijk besluit tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november
2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de
ﬂexi-jobs
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
2/2
David Clarinval, vice-eersteminister en minister van Werk, Koen Peumans
Economie en Landbouw Woordvoerder (NL)
Hertogstraat 61 +32 473 81 11 06
1000 Brussel koen.peumans@clarinval.belgium.be
België
https://clarinval.belgium.be Caroline Dubois
info@clarinval.belgium.be
Woordvoerder (FR)
+32 471 81 84 00
caroline.dubois@clarinval.belgium.be
Frank Vandenbroucke, vice-eersteminister en minister van Arne Brinckman
Sociale Zaken en Volksgezondheid, belast met Woordvoerder (NL)
Armoedebestrijding +32 476 28 83 13
```

### news-flexi-job-scope-2026-06-22 p-383fd6fa27d169f3295488cc (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Wetstraat 23 arne.brinckman@vandenbroucke.fed.be
1040 Brussel
België Billy Buyse
https://vandenbroucke.belgium.be
Woordvoerster (NL)
info@vandenbroucke.fed.be
+32 496 47 44 87
billy.buyse@vandenbroucke.fed.be
Cheryl Isenge
Woordvoerder (FR)
+32 479 15 67 58
Cheryl.Isenge@vandenbroucke.fed.be
© 2026 - news.belgium.be
Powered by TCPDF (www.tcpdf.org)
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-91216db11f3c844809c0464c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2022-06-26 p-dce33af843210f7f8a82fe78 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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
Belgisch Staatsblad
Inhoudstafel van 23 november 2022
Numac : 2022041493
2022041493
```

### pc124-wage-scales-cao-binding-2022-06-26 p-25154a729133bc0b02244d12 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2022-06-26 p-09d75c42e1e96ef92fe2846d (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-a90602765f170b64dab9f219 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 juni 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 1 december 2021
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 16 februari 2022 onder het nummer 170263/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2022-06-26 p-86ff8fcd7b4920358855000e (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-40a19888b24ca0e8a707c694 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in het kader en met naleving van het koninklijk besluit van 30 juli 2021 dat de maximale marge voor de loonkostontwikkeling bepaalt voor de periode 2021-2022.
Zij heeft tot doel de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (registratienummer : 123027/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-wage-scales-cao-binding-2022-06-26 p-e9c98a354ead7d5e1d9c9af9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 3. Artikel 4 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt aangevuld met de volgende paragraaf :
" § 5. De minimumlonen en de effectieve lonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, worden per 1 december 2021 met 0,4 pct. verhoogd.
Ingevolge de verhoging bepaald in het vorige lid, zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :
Categorie I : 14,994 EUR Catégorie I : 14,994 EUR
Categorie I A : 15,740 EUR Catégorie I A : 15,740 EUR
Categorie II : 15,985 EUR Catégorie II : 15,985 EUR
Categorie II A : 16,782 EUR Catégorie II A : 16,782 EUR
Categorie III : 16,999 EUR Catégorie III : 16,999 EUR
Categorie IV : 18,044 EUR Catégorie IV : 18,044 EUR
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2022-06-26 p-5e0243256b29c7ef4865a0ed (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 juni 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-wage-scales-cao-binding-2022-06-26 p-96ca72e06051364ecfa27a67 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-11-23&lg_txt=n&numac_search=2022041493 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 november 2022
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025 (art. 65 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...).
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### income-tax-code-art-154bis-income-2027 p-35121709d459f320b5bdbdd0 (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-58ad0456-690b-4cb3-9fc4-940571cedf30)

```text
Art. 154bis, achtste lid, c) (ingevoegd), treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd (art. 52 en 54, 1ste en 2de lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k).
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2005-12-22-working-time p-1de8b83df9bf153836d7bebf (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Artikel 55. §1. In afwijking op artikel 4 van de wet Article 55. § 1 e r . Par dérogation à l'article 4 de la
van 6 april 1960 betreffende de uitvoering van loi du 6 avril 1960 concernant l'exécution des
bouwwerken, worden de grenzen voor het begin travaux de construction, les limites de début et de
en het einde van de arbeidsdag voor de in artikel 1 fin de la journée de travail dans les entreprises
bedoelde ondernemingen, vastgesteld op 6 uur en visées à l'article 1 e r , sont fixées à 6 heures et à 19
19 uur. heures.
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### inasti-withholding-fr p-c5e4c61d79903ff517799f08 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
De quelles activités s’agit-il ?
L'obligation de retenue dans le statut social des travailleurs indépendants s'applique dans les secteurs de la construction et du nettoyage ("travaux immobiliers"). Pour des raisons pratiques, une liste, non exhaustive, reprenant 28 activités tombant dans le champ d'application de l'article 30bis, §1, 1°, a) de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, a été établie.
Il s'agit des mêmes activités que celles qui tombent dans le champ d'application de l'obligation d'enregistrement des associés actifs et des aidants à la Banque-Carrefour des entreprises.
Consultez la liste des activités qui entrent dans le champ d’application
```

### inasti-withholding-fr p-4e23bfd63f92386f806b21ce (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Qu'entend-on par dettes sociales dans le cadre de l'obligation de retenue dans le statut social des travailleurs indépendants ?
Sont considérées comme des dettes sociales pour l'application de l'obligation de retenue dans le statut social des travailleurs indépendants :
Les cotisations sociales exigibles en tant qu’indépendant (principal et accessoires) ainsi que les amendes administratives pour non-respect de l’obligation d’inscription des associés actifs et des aidants à la BCE et du non-respect de l’obligation de retenue. Les amendes administratives pour affiliation tardive et fictive et les frais éventuellement exposés seront repris dans une phase ultérieure.
Les montants dus en qualité de responsable solidaire (les personnes morales sont solidairement tenues avec leurs associés ou mandataires au paiement des cotisations et des amendes administratives dont ces derniers sont redevables; il en est de même de l'indépendant, en ce qui concerne les cotisations et amendes administratives dues par l'aidant).
La cotisation annuelle forfaitaire ainsi que les accessoires dont la société est redevable.
Ne sont pas considérées comme des dettes sociales pour l'application de l'obligation de retenue dans le statut social des travailleurs indépendants :
Les montants visés ci-dessus, dans la mesure où la somme de ces montants ne dépasse pas un seuil indexé chaque année (fixé à 2.647,00 euros pour l'année de référence 2026). L’introduction de l’obligation de retenue se fera par étapes en fonction du montant de la dette sociale agrégée en commençant par les dettes sociales agrégées les plus élevées.
Les montants visés ci-dessus, dans la mesure où le délai de paiement n'est pas encore arrivé à échéance.
Les montants visés ci-dessus, dans la mesure où ces montants font l'objet d'un plan d'apurement dûment respecté auprès de la caisse d'assurances sociales ou auprès de l'huissier de justice.
Attention ! Les dettes sociales restent en principe dues et exigibles par votre caisse d’assurances sociales pour autant que leur échéance soit dépassée, même si ces dettes ne sont pas prises en compte dans le cadre de l’obligation de retenue dans le statut social des indépendants.
```

### inasti-withholding-fr p-40ecd8888463131791df2e9e (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Je suis donneur d'ordre
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### inasti-withholding-fr p-69dc0b3e271b7290618c9d68 (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Service en ligne Check obligation de retenue
Avant chaque paiement d'une facture émise pour des travaux dans les secteurs concernés, vous devez vérifier si une retenue sur facture doit être effectuée.
Cette vérification peut se faire via www.checkobligationderetenue.be. Il vous suffit d'indiquer le numéro d’entreprise de l’entrepreneur (n° BCE) ou l’identifiant de l’entreprise étrangère et vous obtenez immédiatement le résultat.
Votre entrepreneur ou sous-traitant a des dettes sociales dans le statut social des travailleurs indépendants ? L’entreprise est signalée par un statut rouge dans la case « sécurité sociale » et vous devez peut-être retenir 15% du montant dont vous lui êtes redevable et les reverser à l'Institut national d'assurances sociales pour travailleurs indépendants.
Attention ! Le service en ligne indiquera quel pourcentage de la facture doit être retenu. Aucun statut distinct n’a été prévu pour l’obligation de retenue dans le statut social des travailleurs indépendants.
Plusieurs scénarios sont possibles :
Retenue de 35% :
Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG).
Retenue de 15% :
Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Retenue de 50% :
Il y a une obligation de retenue pour des dettes sociales auprès des Fonds (OPOC, FSEG) et/ou de l’ONSS (35%) et en même temps une retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants (15%). Ce scénario implique qu’il n’y a pas de dettes fiscales.
Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA).
Attention ! Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances.
Lorsque vous devez effectuer une retenue, le service en ligne Check obligation de retenue vous permet de préparer le versement du montant de la retenue sur facture à effectuer pour le compte d'un cocontractant et vous fournit la communication structurée qui doit être reprise lors dudit versement.
Une décision indiquant qu’une retenue sur facture est obligatoire (« statut rouge ») n’est valable qu’au moment de la consultation et est actualisée à chaque consultation.
Une décision indiquant qu’aucune retenue sur facture n’est obligatoire (« statut vert ») ou que l’entreprise ne relève pas du champ d’application («statut gris ») est toujours assortie d’une date de validité expirant lors de la prochaine mise à jour mensuelle (chaque vendredi qui suit le dernier jeudi du mois).
Attention ! Si l’obligation de retenue prend fin en cours de mois, la décision est adaptée sans délai.
```

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (cited by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-4ac721a6b60ebbfff5bf8fa4 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Tekst
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-1bd715d5b2304011c02794fe (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Artikel 1. Artikel 1 van het koninklijk besluit van 30 augustus 2026 tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de flexi-jobs, wordt aangevuld met de bepaling onder 6°, luidende:
"6° het paritair comité voor de schoonmaak (PC 121) met uitzondering van gepensioneerden als bedoeld in artikel 3, 7°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken;".
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-392a583df0eace765e5fdd96 (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027.
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-ac1ff9d36d9eb4e73aeed6b8 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### news-pc121-flexi-exclusion-2026-10-02 p-606a6ec3218f468a22a59a90 (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Uitsluiting paritair comité voor de schoonmaak uit het toepassingsgebied van de flexi-jobs
2 oktober 2026
De ministerraad keurt op voorstel van minister van Werk David Clarinval en minister van Sociale Zaken Frank Vandenbroucke een ontwerp van koninklijk besluit goed tot uitsluiting van het paritair comité voor de schoonmaak uit het toepassingsgebied van de flexi-jobs.
De wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs heeft het toepassingsgebied van de flexi-jobs uitgebreid naar alle publieke en private sectoren. Het blijft echter mogelijk voor sectoren om een gehele of gedeeltelijke uitsluiting uit het toepassingsgebied te vragen.
Het ontwerp van koninklijk besluit beoogt het paritair comité voor de schoonmaak (PC 121) uit te sluiten uit het toepassingsgebied van de flexi-jobs, behalve voor wat de gepensioneerden betreft die in deze sector een flexi-job uitoefenen. Het PC 121 heeft hieromtrent een collectieve arbeidsovereenkomst gesloten en de vraag tot gedeeltelijke uitsluiting gesteld.
Het ontwerp wordt ter advies voorgelegd aan de Raad van State.
Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 30 augustus 2026 tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de flexi-jobs
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (context by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (cited by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### fps-employment-posting-sheet-pc124-en p-6c4483c7d8d619052c6b29d4 (cited by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
• National Holiday (21/7)
• Ascension (15/8)
• All Saints day (1/11)
• Armistice Day (11/11)
• Christmas (25/12)
Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D.
01/04/2022- B.O.G. 02/05/2022)
Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period
2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)
More information on the site of the FPS ELSD:
JC 124 27
Latest modification: 13/10/2026
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
case-posting-belgium/public-holidays
4.3 Legal Holidays
20 Legal Holidays (in five-day system):
The legal holidays which the worker is entitled to, shall be calculated annually as a function of the sum
of the number of worked days and equivalent days in the holiday service year.
More information on the site of the FPS ELSD:
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### fisconet-notice-fiche-281-10-income-2025 p-c4a58f715d789a081de4b71c (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
de code 337 vermelde achterstallen betrekking hebben.
bij werkgevers met een geregistreerd kassasysteem
Gewone bezoldigingen (code 395)
Vermeld hier het totale bedrag van de bezoldigingen betaald of toegekend aan
werknemers voor ‘overuren in de horecasector’ gepresteerd bij werkgevers die
gebruik maken van een geregistreerd kassasysteem49.
Aantal overuren (code 396)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
de code 395 vermelde bezoldigingen betrekking hebben.
Achterstallen (code 397)
Vermeld hier het totale bedrag van de afzonderlijk belastbare achterstallen van
de bezoldigingen betaald of toegekend aan werknemers voor ‘overuren in de
horecasector’ gepresteerd bij werkgevers die gebruik maken van een
geregistreerd kassasysteem50.
44 Als bedoeld in art. 26bis, § 2bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
45 Als bedoeld in art. 25bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
46 Art. 3, 5°, geconsolideerde W 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015) en circulaire
2018/C/113 van 02.10.2018.
47 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
```

### fisconet-notice-fiche-281-10-income-2025 p-d832065191867d7d9993b566 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
48 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
49 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
50 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
40/65
Versie 1 – 23 januari 2026.
Aantal overuren (code 398)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
code 397 vermelde achterstallen betrekking hebben.
Fracties van overuren
Druk gedeelten van overuren uit in decimalen en rond honderdsten af naargelang het
cijfer van de duizendsten al dan niet 5 overschrijdt (vb. 3 overuren en 20 minuten =
3,333 afgerond tot 3,33 en 6 overuren en 40 minuten = 6,666 afgerond tot 6,67).
Vermeld steeds de decimalen (vb. 3,33 + 6,67 = 10,00).
VAK 18
Overuren die recht geven op een overwerktoeslag
Welke overuren worden hier beoogd?
Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren
```

### fisconet-notice-fiche-281-10-income-2025 p-341cfb54b8a62127c6573d6c (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
die recht geven op een wettelijke overwerktoeslag en die in aanmerking komen voor
belastingvermindering51.
Het is daarbij van geen belang of die toeslag werd betaald of toegekend dan wel in
inhaalrust werd omgezet, noch wanneer deze betaling gebeurde of de inhaalrust werd
genomen.
Welke overuren mag u hier niet vermelden?
Vermeld hier in geen geval
• de overuren waarvan de bezoldigingen waarop ze betrekking hebben,
onderworpen zijn aan een verminderde belasting in uitvoering van art. 155 of
156, WIB 92.
• de overuren in de horecasector zoals bedoeld in vak 17.
Totaal aantal werkelijk gepresteerde overuren
die in aanmerking komen voor de begrenzing tot 180 uren:
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk en
dat voorheen beperkt werd tot 130 uren maar tijdelijk verhoogd is tot 180 uren52.
die in aanmerking komen voor de begrenzing tot 180 uren (bouw met
registratiesysteem)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk
```

### fisconet-notice-fiche-281-10-income-2025 p-099f1005484ad9b5a1718916 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
voor een werkgever die werken in onroerende staat verricht en die gebruik maakt
van een elektronisch aanwezigheidsregistratiesysteem.
Totaal (code 305)
Vermeld hier de som van de hiervoor vermelde overuren.
51 Art. 154bis, WIB 92 en circulaire Ci.RH.244/573.732 (AOIF 34/2008) van 26.09.2008.
52 Art. 65 t.e.m. 68, Programmawet 18.07.2025 (BS 29.07.2025) en circulaire 2025/C/53 van 018.09.2025.
41/65
Versie 1 – 23 januari 2026.
die in aanmerking komen voor de begrenzing tot 280 uren (code 238)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat t effectief gepresteerd werd in het belastbaar tijdperk bij
een werkgever die hoofdzakelijk wegenwerken uitvoert, met uitsluiting van het
aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor
wie de overheid oplegt om in het weekend, op feestdagen of ’s nachts te werken,
op voorwaarde dat die werkgever gebruik maakt van een elektronisch
aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat het
overwerk daadwerkelijk werd gepresteerd tijdens de hiervoor omschreven
werkzaamheden waarvoor de overheid oplegt om in het weekend, op feestdagen
of ’s nachts te werken53.
die in aanmerking komen voor de begrenzing tot 360 uren (code 317)
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 3. This additional salary is only granted for the time spent on work performed on the places
concerned.
2.2.9.2 Entry into force
Art.4. This CLA comes into effect on 1 April 1990 and is concluded for an indefinite period.
3 Reimbursement of Travel, Board and Lodging
expenses
As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions
mentioned in Article 5, paragraph 1, subparagraph 2, of the Act of 5 March 2002 concerning the
working, remuneration and employment conditions in case of posting of workers in Belgium and the
monitoring thereof. In other words, they will only have to be paid when the posted workers have to
move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer
from that workplace to another workplace).
On the other hand, they may not apply to travel between the country of origin and the workplace in
Belgium.
3.1 Boarding and housing costs
CLA of 12 June 2014 (123026) (R.D.21/04/2015 - B.O.G. 08/05/2015)
indexed housing allowance: EURO 16.95 (10/2026)
indexed boarding reimbursement: EURO 35.48 (10/ 2026)
3.1.1 Boarding and housing
```

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-en p-39503ec3858501d21cafc093 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a
compensation for boarding and housing per day.
The compensations applicable from 1 July 2014 onwards are:
• Housing allowance: EUROS 12.47;
• Boarding Reimbursement: EUROS 26.11.
JC 124 23
Latest modification: 13/10/2026
These amounts are adapted at the beginning of each quarter to the evolution of the consumer price
index. The new rates of the allowances equal to the basic amounts multiplied by the new index and
divided by the initial index.
For the purposes of the 3rd paragraph shall apply:
• Basic amounts: the amount valid on 1 July 2014;
• The new index: the average of the indices of consumer prices for the first two months of the
quarter preceding the quarter in which the adjustment is made;
• The starting index: 100.355.
The amount of such compensations shall, however, be adjusted only when the linkage to the index has
the following repercussions:
a. increase or decrease with EUROS 0.02 for the housing allowance;
b. increase or decrease with EUROS 0.05 for the boarding allowance.
3.1.2 Validity
```

### fps-employment-posting-sheet-pc124-en p-c159ab0b42f9f54164fee580 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art.8. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
3.2 Intervention in the travel expenses
CLA of 30 September 2019 (156421) (R.D. 06/09/2020 – B.O.G. 07/10/2020)
amended by the CLA of 5 February 2026 (198496) (The binding force has been requested.)
amended by CLA of 26 June 2023 (181686) (R.D. 01/09/2024 B.O.G. 07/01/2025)
art5§4 and art6 of CLA 156421 are amended by CLA 181686
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée.
3 Remboursement des dépenses de Voyage, de
Logement et de Nourriture
A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement
dans les conditions mentionnées par l’article 5, paragraphe 1 er, alinéa 2, de la loi du 5 mars 2002
concernant les conditions de travail, de rémunération et d’emploi en cas de détachement de
travailleurs en Belgique et le respect de celles-ci. Autrement dit, elles ne devront être payées
que lorsque les travailleurs détachés doivent se déplacer vers ou depuis leur lieu de travail habituel en
CP 124 24
Dernière adaptation: 13/10/2026
Belgique, ou lorsqu’ils sont temporairement envoyés par leur employeur de ce lieu de travail vers un
autre lieu de travail).
Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le
lieu de travail en Belgique.
3.1 Nourriture et logement
CCT du 12 juin 2014 (123026) (A.R. 21/04/2015 - M.B. 08/05/2015)
Indemnité de logement indexée : 16,95 EUR (10/2026)
Indemnité de nourriture indexée: 35,48 EUR (10/2026)
3.1.1 Logement et nourriture
```

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### fps-employment-posting-sheet-pc124-fr p-1eff2d88249700b155883a44 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L'employeur peut se soustraire à l'obligation prévue à l'article 4, moyennant paiement, par jour
ouvrable, d'une indemnité de logement et d'une indemnité de nourriture.
Le montant des indemnités valables à partir du 1er juillet 2014 s'élève à :
• Indemnité de logement : 12,47 EUR ;
• Indemnité de nourriture : 26,11 EUR.
Ces montants sont adaptés au début de chaque trimestre à l'évolution de l’indice des prix à la
consommation. Les nouveaux montants des indemnités sont égaux aux montants de base, multipliés
par le nouvel indice et divisés par l’indice de départ
Pour l'application de l'alinéa 3, il faut entendre par :
• montants de base : les montants en vigueur au 1er juillet 2014 ;
• le nouvel indice : la moyenne des indices des prix à la consommation des deux premiers mois
du trimestre qui précède le trimestre au cours duquel l'adaptation a lieu;
• l'indice de départ : 100,355.
Toutefois, le montant de ces indemnités n'est modifié que lorsque l'incidence de la liaison à l'indice
implique les changements suivants :
a. une augmentation ou diminution de 0,02 EUR pour l'indemnité de logement ;
b. une augmentation ou diminution de 0,05 EUR pour l'indemnité de nourriture.
3.1.2 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### fps-employment-posting-sheet-pc124-fr p-274536de03295477ba07d998 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
CP 124 25
Dernière adaptation: 13/10/2026
3.2 Frais de déplacement
CCT du 30 septembre 2019 (156421) (A.R. 06/09/2020 -M.B. 07/10/2020)
modifié par la CCT du 5 février 2026 (198496) (La force obligatoire est demandée.)
modifiée par la CCT du 26 juin 2023 (181686) (A.R. 01/09/2024 – M.B. 07/01/2025
(Art5§4 et art6 sont modifiés par la CCT 181686)
(Art6 est modifié par la CCT 198496)
```

