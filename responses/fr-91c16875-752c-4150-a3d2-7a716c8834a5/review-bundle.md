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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e

- inputSha256: `02fd41f567ff997c78c35bbf31e9d7bd527a100d858cfd14b65488c61504869a`
- dependencyDigests: `{"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (context), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9b303f9b15233dca8441192b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 1, 4° (installations of rubric 12; version from 12 December 2022): the necessary measures are taken to prevent soil and groundwater pollution, with a liquid-tight bund under the transformers and shunt reactors that collects leaking dielectric fluid; for an existing transformer the bund is installed at its first renewal, modification, replacement or relocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen; daartoe wordt onder de transformatoren en shuntreactoren een vloeistofdichte inkuiping voorzien die bij lek de diëlektrische vloeistof opvangt. Wanneer het gaat om een bestaande transformator dient voormelde inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-808ae771f55caffc4c0af464","versionStart":"2026-11-03","quote":"69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;\n72° er wordt een rubriek 12.6 toegevoegd"}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that has transformers or shunt reactors.","evidenceIds":["e2","e4"]},"action":{"text":"Takes the necessary measures to prevent soil and groundwater pollution, including a liquid-tight bund under the transformers and shunt reactors that collects the dielectric fluid in case of a leak.","evidenceIds":["e6"]},"conditions":[{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]},{"text":"For an existing transformer the bund is installed at its first renewal, modification, replacement or relocation; the text names this transition for transformers only, not for shunt reactors, and does not define \"existing\".","evidenceIds":["e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The archived copy of the list states that mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 (stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7); the lower threshold of rubric 12.2, 1° is shown only as \"...\" in the extraction, and rubrics 12.1 to 12.6 were not read in full here. Whether a given transformer or shunt reactor is classified in rubric 12, or falls instead under art. 6.13.1.1 and art. 6.13.2.2 (lk-222bbab8-d91c-4b3c-afc5-14136ee818d9), was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","The capacity of the bund is not set in this text. Whether a shunt reactor that existed before this version has a transition was not established and stays unknown.","For Flie: relevant only to a company that operates a classified transformer or shunt reactor at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind final reviews run-lr5-opus-w6-92482-fin-a and -b): split from lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b, which joined the PCB/PCT prohibition of art. 5.12.0.2 § 1, 1° with its § 2 regime and the three construction obligations of § 1, 2° to 4°; this record states art. 5.12.0.2 § 1, 4° with the existing-transformer transition only, with the chapter scope, the rubric 12.2 site exclusion and the transitional rules. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b","evidenceIds":["e1","e3"],"note":"Successor of the compound record for one rule of art. 5.12.0.2, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e1","e7"],"note":"Start of the archived version of art. 5.12.0.2, which contains the rule. The classification list (annex 1, rubric 12.2), quoted only for the scope, is printed in its version from 3 November 2026; for rubric 12 the decree of 1 October 2026 changed rubrics 12.1.1, 12.1.2 and 12.4 and added 12.6, not 12.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93

- inputSha256: `e7da9ebed7183c0928153e643b85306871c847d71d92fac4e01897e31c11025a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (cited), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-b3784556879cdd56a2093b1d (context), flemish-vlarem-ii-1995/p-3c832ac7891231cca154d487 (cited), flemish-vlarem-ii-1995/p-b89317f59c41315858f20f74 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-15b4bbeda9a32261ab668309 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-ff884da24ba96705afeb1266 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-e4a5d4271f93c39334eca002 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-389f486674bfcbbc59457b10 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-0e91d2cbf37216562c5d112d (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-c61c841647ac93461b6b400e (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-e0192d1e9090e499022cbdb4 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8fcb5461c60195d54e4513d3 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-027b04894b0dd4a6daf91966 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e0c19538501f2c090de0ecbb (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d64add1b5dc1e4c50ff618aa (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc688c7f6579dc8c51b30155 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7dc5d8d52b58cae05b497935 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-23bf2e83a9fc40201d540110 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-5894321e730346c046fa7e02 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-34b6335e493a5c5abb9e05d4 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-5efbec4bf3989b8fbc0f3dd5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93","kind":"obligation","title":"VLAREM II art. 5.17.4.2.4 § 5, second subparagraph, and art. 5.17.4.2.5 § 8 (versions from 1 January 2025), stores of dangerous liquids classified under rubric 17 (section 5.17.4): measures are taken to prevent motor vehicles from passing over, and loads from being stored above, directly buried underground tanks or the pit holding underground tanks, unless they are protected by a non-combustible floor of sufficient strength","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c5fd880d4397da222221ded9","versionStart":"2025-01-01","quote":"Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"§1. Houders die in een groeve worden geplaatst"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3c832ac7891231cca154d487","versionStart":"2025-01-01","quote":"§8. Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-ff884da24ba96705afeb1266","quote":"Art. 140. In artikel 5.17.4.2.4, § 5, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e18","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-e4a5d4271f93c39334eca002","quote":"Art. 141. In artikel 5.17.4.2.5, § 8, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e19","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-c61c841647ac93461b6b400e","quote":"Art. 306. Dit besluit treedt in werking op 1 oktober 2019."},{"id":"e20","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-027b04894b0dd4a6daf91966","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven."},{"id":"e21","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-e0c19538501f2c090de0ecbb","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2 wordt het tweede lid opgeheven."},{"id":"e22","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e23","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7dc5d8d52b58cae05b497935","quote":"Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e24","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-34b6335e493a5c5abb9e05d4","quote":"§8. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut."}],"actor":{"text":"The operator of a store of dangerous liquids classified under rubric 17 with underground tanks (the paragraphs are worded passively).","evidenceIds":["e2","e4","e5"]},"action":{"text":"Takes measures to prevent motor vehicles from passing over, and loads from being stored above, the directly buried tanks or the pit.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The installation falls under rubric 17 as far as dangerous solids or liquids are concerned (section 5.17.4 scope); for liquid fuels only pictogram GHS02 is taken into account for the section.","evidenceIds":["e5","e10"]},{"text":"The tanks are buried directly in the ground (art. 5.17.4.2.4) or placed in a pit (art. 5.17.4.2.5); the text says 'motorvoertuigen' (motor vehicles), narrower than the 'voertuigen' of section 5.6.1.","evidenceIds":["e1","e2","e3","e4"]},{"text":"A tank replacing an existing tank meets all requirements of the decree except the separation distances.","evidenceIds":["e9"]}],"exceptions":[{"text":"The measures are not required where the tanks or the pit are protected by a non-combustible floor of sufficient strength.","evidenceIds":["e2","e4"]},{"text":"Existing tanks (art. 5.17.4.2.11 §§ 1-2) are exempt from the distance and prohibition rules and from the section's rules on the construction and installation method of the tanks; whether the measures against traffic and loads are a construction or installation rule or a prohibition rule, and so whether the exemption reaches them, is not stated in the text and is left unknown.","evidenceIds":["e7"]},{"text":"Underground tanks first classified under rubric 17.2 or 17.3 from 1 June 2015 are likewise exempt from the distance and prohibition rules, separation distances and construction and installation rules; whether the measures against traffic and loads are a construction or installation rule or a prohibition rule, and so whether the exemption reaches them, is not stated in the text and is left unknown.","evidenceIds":["e8"]},{"text":"Short-term storage linked to transport, including loading and unloading and transfer between modes in ports, on quays or in rail yards, is not subject to the regulation, unless the store is meant for regular short-term storage there.","evidenceIds":["e6"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-aec4f73e-f35d-4156-94b4-cc11f86743fa, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the rubric 17 measures against motor vehicles and loads over buried tanks or a tank pit. Quotations re-checked against the archived text. The original keeps its text and history.","Justified non-split: art. 5.17.4.2.4 § 5, second subparagraph (directly buried tanks) and art. 5.17.4.2.5 § 8 (tanks in a pit) are separate paragraphs with the same actor, the same wording ('motorvoertuigen'), the same consequence and the same floor exception; only the placement differs and the conditions keep the two apart. The rubric 6.4 rule, which says 'voertuigen', is in lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.4.2.4, 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12 in their versions from 1 January 2025 and arts. 5.17.4.1.1 and 5.17.4.1.2 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Relevant to groundworks and paving around a classified buried tank; the text does not say who designs the protective floor or what 'sufficient strength' means. Which regime applies to a given depot tank (rubric 6.4 or rubric 17) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified. The environmental permit may set other or additional conditions.","The classification rows of rubric 17 (17.3 for stores of dangerous liquids) and their exclusions were not re-read for this record.","For private heating-fuel tanks outside classified installations, VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025) sets a separate rule: the top of the tank lies at least 0.50 m below ground level and loads above it are to be avoided or carried by a sufficiently strong cover; not stated here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aec4f73e-f35d-4156-94b4-cc11f86743fa","evidenceIds":["e2"],"note":"Atomic successor: arts. 5.17.4.2.4 § 5, second subparagraph, and 5.17.4.2.5 § 8 (no motor vehicles or loads over buried tanks or pit, rubric 17)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24"],"note":"The decree of 3 May 2019, in force on 1 October 2019, replaced \"voertuigen\" by \"motorvoertuigen\" in both quoted paragraphs. The decree of 6 September 2024 behind the versions of 1 January 2025 changed only §§ 1 and 2 of both articles. From 1 June 2015 the same rule stood in the decree of 16 May 2014 with the wider word \"voertuigen\" (vehicles)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a

- inputSha256: `524ba3ffa4c4a536f86d4d3cb9ac92818eaa99941a33b36c6460a24ae1ca95ed`
- dependencyDigests: `{"lk-d6c12e1c-9674-46c8-829e-599379e9cec3": "f48f53d8d3b47d24103396af5242237bcad1add762d507c0fca40cfbf6e30830"}`
- passages: flemish-vlarem-ii-1995/p-ac30620cb234643a5700ce14 (context), flemish-vlarem-ii-1995/p-7b395f0fd83c866e1c5777d0 (cited), flemish-vlarem-ii-1995/p-b70820741ca5e660a7fa0f68 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-450bcef7eaa7ec2123293f4e (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context), flemish-vlarem-ii-1995/p-f4cc19b34e925b0d99dc690f (context), flemish-vlarem-ii-1995/p-9779e79e83c4c2b503636ee1 (cited), flemish-vlarem-ii-1995/p-eb67bfe8b0386b47b4a2c57d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a","kind":"obligation","title":"VLAREM II art. 5.2.1.8 § 3, first sentence (version from 23 February 2017), waste-processing installations of rubric 2 within section 5.2.1: unless the environmental permit provides otherwise, a copy of all permits of the installation and the approved work plan are kept available for the inspector in the installation; not for site installations of rubric 2.2.2 h) (art. 5.2.1.1 § 6)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7b395f0fd83c866e1c5777d0","versionStart":"2017-02-23","quote":"§ 3. Een afschrift van alle vergunningen waarover de inrichting beschikt en het goedgekeurde werkplan, worden, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-450bcef7eaa7ec2123293f4e","versionId":"1553161","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9779e79e83c4c2b503636ee1","versionStart":"2017-02-23","quote":"ART. 5.2.1.8. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-817670bd7e2c3b9626974007","versionStart":"2026-11-03","quote":"7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;\n8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;\n9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;\n10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of an installation classified under rubric 2 to which section 5.2.1 applies (the sentence is passive; the operator is the addressee by context).","evidenceIds":["e1","e2"]},"action":{"text":"Keep a copy of all permits of the installation and the approved work plan available for the inspector in the installation.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.2 of VLAREM II applies to installations in rubric 2 of the classification list (art. 5.2.1.1 § 1); the chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees (art. 5.2.1.1 § 2, not quoted).","evidenceIds":["e2"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation or activity may provide otherwise.","evidenceIds":["e1"]},{"text":"Art. 5.2.1.1 § 3: the chapter's conditions on acceptance of waste, the work plan and layout and infrastructure do not apply to storage of waste, pending its regular removal, in the installation where it is produced; whether that also removes the duty to keep an approved work plan available here is not stated.","evidenceIds":["e3"]},{"text":"Art. 5.2.1.1 § 6: section 5.2.1, which contains art. 5.2.1.8, does not apply to installations in rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b). Rubric 2.2.2 h) (class 3) is the storage and mechanical treatment of waste from one specific construction and demolition site or road works, where at least 50% of the material is usefully applied at its place of origin after treatment, the installation operates for no longer than one year and stands within 1,000 m of the road works or on the plot itself or an adjacent plot of the construction and demolition site; rubrics 2.3.2 f) and 2.3.3 b) concern residual liquids from filling and cleaning plant-protection spraying equipment.","evidenceIds":["e4","e5"]},{"text":"Rubric 2 title exceptions (classification list, version from 3 November 2026): the following are part of the collection and transport chain and, unless the annex provides otherwise, are not waste-processing installations: (1) dismantling, cleaving, cutting, pressing or sawing waste at the place of production before any collection, for organised regular removal; (2) temporary storage and sorting of waste at its place of production for organised regular removal, the operating seat or head office counting as the place of production for a producer that works at external locations; (3) temporary storage and sorting at one operating seat of business waste from several operating seats of the same natural or legal person, for organised regular removal, but not for waste managed or produced by waste processors, collectors, dealers or brokers (see lk-d6c12e1c-9674-46c8-829e-599379e9cec3).","evidenceIds":["e6","e7","e8"]}],"limitations":["Force: the Codex Vlaanderen consolidation compared on 9 December 2026 shows art. 5.2.1.8 in the version from 23 February 2017 and art. 5.2.1.1 in the version from 4 October 2014 as current, with no later or future version. The VLAREM II amending decrees of 12 September 2025 (chemical waste gas), 1 October 2026 (industrial emissions) and 1 October 2026 (air quality), read in full in December 2026, do not amend either article. The 2017 wording of art. 5.2.1.8 comes from art. 251 of the archived Flemish government decree of 27 November 2015 implementing the environmental permit decree (p-2c3f3e424f6d43da933a0a36); the decree behind the 2014 version of art. 5.2.1.1 is not archived.","Existing installations: no transitional provision for art. 5.2.1.8 was identified in section 5.2.1 (art. 5.2.1.1 and art. 5.2.1.9 were read; arts. 5.2.1.2 to 5.2.1.7 were not re-read for this split) or in the archived amending decrees; whether one exists elsewhere is unknown.","For a construction company: an on-site crusher meeting all conditions of rubric 2.2.2 h) is class 3 and outside section 5.2.1, so this article does not bind it; a contractor's yard that only stores and sorts its own waste for organised regular removal is not a rubric 2 installation under the title exceptions; a yard crushing or screening inert waste from other sites is classified under rubric 2.2.2 a) (up to 1,000 m3 class 2, more than 1,000 m3 class 1) and is bound by it. Whether a particular installation meets the conditions is a question of fact for the company and its permit.","For Flie: copies of the permits and the work plan could be kept as office documents; Flie is not the place where the law requires them to be kept.","LR5 improvement 2026-12-15: split from the compound record lk-120df18c-37da-4568-8a69-ca33f7962ca9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independent rules of art. 5.2.1.8 §§ 1 to 3; this record states only the duty to keep the permits and approved work plan available (§ 3, first sentence). The art. 5.2.1.1 § 6 exclusion of rubric 2.2.2 h) site installations and rubric 2 title exceptions 1 and 3 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-120df18c-37da-4568-8a69-ca33f7962ca9","evidenceIds":["e1"],"note":"Permit and work-plan part of the compound record. e1, e2, e3, e7 repeat the original's e5, e8, e9, e10."},{"type":"DEPENDS_ON","target":"lk-d6c12e1c-9674-46c8-829e-599379e9cec3","evidenceIds":["e7"],"note":"Whether a store of a company's own waste is a rubric 2 installation at all depends on the rubric 2 title exceptions stated there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e6","e7","e8","e9","e10"],"note":"Start of the archived version of art. 5.2.1.8, which contains the rule. The classification list (annex 1, rubric 2), quoted only for the scope, is printed in its version from 3 November 2026; the decree of 1 October 2026 did not change the quoted heading of rubric 2 or rubric 2.2.2 h). Earlier versions of the quoted list text were not read. An earlier version of the article may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a44c9f56-23d1-49db-9c16-66afce5abe3a

- inputSha256: `c1298e4a5eb93c3f9150510fc81cfbbd39b925260877f70927f9ce5f2e18d695`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7bcf00857e9a1063bbcad063 (context), flemish-vlarem-ii-1995/p-072c896c429f8d036a3ac8fb (cited), flemish-vlarem-ii-1995/p-498a0d45f8cdc2a79495e7a4 (context), flemish-vlarem-ii-1995/p-7c8a1330510a2c9e0910027b (context), flemish-vlarem-ii-1995/p-3ba247681fefea1e3131dfc6 (cited), flemish-vlarem-ii-1995/p-a549bf0ea64387f708ba7094 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0430c42e25bbbc970674961f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d9dbc9608740057477985f80 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0c36348d48b94c72f16c5171 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context), flemish-environment-amendment-decree-2016-03-18/p-1b810d86f53e69ecf72c6e68 (context), flemish-environment-amendment-decree-2016-03-18/p-e8b10f70df0296d769602bb3 (cited), flemish-environment-amendment-decree-2016-03-18/p-f4d872eaa6d532a0dfec9302 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a44c9f56-23d1-49db-9c16-66afce5abe3a","kind":"obligation","title":"VLAREM II art. 5.17.3.2.9 § 3 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): the presence of gases marked with hazard pictogram GHS02 (group 1) and the ban on smoking and making fire are indicated by regulatory pictograms","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3ba247681fefea1e3131dfc6","versionStart":"2015-06-01","quote":"§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d9dbc9608740057477985f80","quote":"§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid."},{"id":"e16","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e17","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-e8b10f70df0296d769602bb3","versionStart":"2016-09-05","quote":"In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer \"5.6.2.3.6\" vervangen door het artikelnummer \"5.6.1.3.6\", de zinsnede \"5.7.1.4, § 2\" vervangen door de zinsnede \"5.7.1.4, § 1\" en wordt de zinsnede \"5.17.4.1.16, §§ §§ 3, 4, 5, 6\" vervangen door de zinsnede \"5.17.4.1.16\"."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Indicates the presence of GHS02 (group 1) gases and the smoking and fire ban with regulatory pictograms.","evidenceIds":["e2"]},"conditions":[{"text":"For rooms or places with group 1 gases, art. 5.17.3.1.2 § 3, last subparagraph (version from 1 October 2019) requires clearly visible pictograms set by the royal decree of 17 June 1997 for the same information.","evidenceIds":["e7"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e5","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.9 § 3 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2; art. 3.2.3.3 and 3.2.3.2 (CLP adaptation of existing storage) are the only transitional rules identified, and whether they reach this article for a given store stays unknown.","Reading: the text does not say whether the pictogram for the presence of GHS02 gases is needed only where group 1 gases are stored; the smoking and fire ban pictogram is read as needed for every store of the subsection. The royal decree of 17 June 1997 on safety signs was not read. Parallel record for art. 5.17.3.1.2: lk-8565c57f-9326-4f4d-88d4-426bc800196e.","For Flie: a depot's gas-cylinder store could carry a short office-configured safety note (no smoking, no open flame, staff only), off by default on worker screens; it is advice, not a rule, and Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564, which joined arts. 5.17.3.2.9 to 5.17.3.2.11 with mixed actors and stated the zone 2 rule for all electrical appliances; this record states art. 5.17.3.2.9 § 3 only. The original keeps its text and history.","Research packages rq-ae972fa64189d2e143722ade5af75d27 and rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e11","e12","e13","e5","e14","e15","e16","e17"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 1 October 2019 is that of the related art. 5.17.3.1.2, where the decree of 3 May 2019 changed only one word in § 3, 4°. The version of 5 September 2016 is that of the transitional art. 3.2.3.3, where only article references were corrected. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba

- inputSha256: `0cc4015e1e4e569d7a43be917f333c49904afa84a2a46cb986631652c3a63d3d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7bcf00857e9a1063bbcad063 (context), flemish-vlarem-ii-1995/p-072c896c429f8d036a3ac8fb (cited), flemish-vlarem-ii-1995/p-498a0d45f8cdc2a79495e7a4 (cited), flemish-vlarem-ii-1995/p-7c8a1330510a2c9e0910027b (context), flemish-vlarem-ii-1995/p-7356460efaa38dfecacfb772 (cited), flemish-vlarem-ii-1995/p-604beb5bd6a2eb30557634d9 (cited), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-25e8493e4e545b289fb12986 (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dc7dc4a38dd269807eee1b6b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a70bf7bb295783b070beed5c (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0430c42e25bbbc970674961f (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context), flemish-environment-amendment-decree-2016-03-18/p-1b810d86f53e69ecf72c6e68 (context), flemish-environment-amendment-decree-2016-03-18/p-e8b10f70df0296d769602bb3 (cited), flemish-environment-amendment-decree-2016-03-18/p-f4d872eaa6d532a0dfec9302 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba","kind":"obligation","title":"VLAREM II art. 5.17.3.2.9 § 1 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): where group 1 (GHS02) gases are stored, the electrical appliances referred to in §§ 1 and 2 of art. 5.17.3.2.8 (the heating appliances) are kept to a minimum and meet the AREI requirements for a zone 2, without prejudice to art. 5.17.3.1.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-498a0d45f8cdc2a79495e7a4","versionStart":"2015-06-01","quote":"§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604beb5bd6a2eb30557634d9","versionStart":"2015-06-01","quote":"§1. Alleen verwarming door middel van vloeistof, stoom of hermetische elektrische apparaten is toegelaten evenals verwarmingssystemen die gelijkwaardige veiligheidswaarborgen bieden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7356460efaa38dfecacfb772","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.8. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e17","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a70bf7bb295783b070beed5c","quote":"§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2."},{"id":"e19","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e20","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-e8b10f70df0296d769602bb3","versionStart":"2016-09-05","quote":"In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer \"5.6.2.3.6\" vervangen door het artikelnummer \"5.6.1.3.6\", de zinsnede \"5.7.1.4, § 2\" vervangen door de zinsnede \"5.7.1.4, § 1\" en wordt de zinsnede \"5.17.4.1.16, §§ §§ 3, 4, 5, 6\" vervangen door de zinsnede \"5.17.4.1.16\"."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1 that stores group 1 gases.","evidenceIds":["e1","e4","e5","e6"]},"action":{"text":"Keeps the electrical heating appliances referred to in art. 5.17.3.2.8 §§ 1-2 to a minimum and has them meet the AREI requirements for a zone 2.","evidenceIds":["e2"]},"conditions":[{"text":"Only where gases of group 1 (marked with hazard pictogram GHS02, art. 5.17.3.1.1 § 4) are stored.","evidenceIds":["e2","e6"]},{"text":"The rule covers the electrical appliances mentioned in art. 5.17.3.2.8 §§ 1-2, i.e. the hermetic electric heating appliances allowed there and the heaters whose placing § 2 governs; the text does not extend it to all electrical equipment of the store.","evidenceIds":["e2","e3"]},{"text":"It applies without prejudice to art. 5.17.3.1.2 (version from 1 October 2019), which for rooms or places with group 1 gases separately requires, among others, measures against dangerous electrostatic charges.","evidenceIds":["e2","e9"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e7","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.9 § 1 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2; art. 3.2.3.3 and 3.2.3.2 (CLP adaptation of existing storage) are the only transitional rules identified, and whether they reach this article for a given store stays unknown.","The AREI zone 2 requirements were not read. Other electrical rules of the section (art. 5.17.3.1.5: Codex on well-being at work, AREI explosive-atmosphere rules and the royal decree of 26 March 2003) are not stated here.","The art. 5.17.3.1.2 rules are in their own records (e.g. lk-229cb81a-a65f-4372-96df-fa4500d5d286 for § 3, 1°); § 1 (electrostatic charges) and § 2 (heating) of that article were not found as separate records.","For Flie: a depot's gas-cylinder store could carry a short office-configured safety note (no smoking, no open flame, staff only), off by default on worker screens; it is advice, not a rule, and Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564, which joined arts. 5.17.3.2.9 to 5.17.3.2.11 with mixed actors and stated the zone 2 rule for all electrical appliances; this record states art. 5.17.3.2.9 § 1 only. The original keeps its text and history.","Research packages rq-ae972fa64189d2e143722ade5af75d27 and rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e7","e17","e18","e19","e20"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 1 October 2019 is that of the related art. 5.17.3.1.2, where the decree of 3 May 2019 changed only one word in § 3, 4°. The version of 5 September 2016 is that of the transitional art. 3.2.3.3, where only article references were corrected. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a5f51886-3a23-4f97-8aa5-82601328c5f8

- inputSha256: `c7f75959d9804dd7b6df741b026cf52e02d02c6451f83d2b1b8cb945a6b30ec7`
- dependencyDigests: `{"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712": "aa1b44360d83e2c51e40df892f655cf77197502a460034c18cdf0f7d257e7942", "lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-8e012a4dc4b62d959ec8faaf (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9b303f9b15233dca8441192b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a8aa88a0e8ff31fe0c2c00a5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-b49bcdd51c049d2e1bf568d2 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-603bf7c9468929b50b3f8cd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5f51886-3a23-4f97-8aa5-82601328c5f8","kind":"prohibition","title":"VLAREM II art. 5.12.0.2 § 2, second sentence, 5° (installations of rubric 12; version from 12 December 2022): for existing transformers containing PCBs that may still be used, without prejudice to VLAREMA, topping up with PCBs is prohibited, and until they are cleaned, taken out of use or removed under VLAREMA, maintenance may continue only to keep the PCBs within the technical standards or specifications for dielectric quality, provided the transformers are in good condition and do not leak","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.\n1° | ...\n2° | meer dan 1000 kVA | 2 | T"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"1° het bijvullen van transformatoren met pcb's is verboden;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45df23815e2ad8b4fc5a0050","versionStart":"2022-12-12","quote":"2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-808ae771f55caffc4c0af464","versionStart":"2026-11-03","quote":"69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;\n72° er wordt een rubriek 12.6 toegevoegd"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-b49bcdd51c049d2e1bf568d2","quote":"1° het bijvullen van transformatoren met pcb's is verboden;"}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that has an existing transformer containing PCBs which the § 2 exception keeps in use.","evidenceIds":["e2","e4","e8"]},"action":{"text":"Does not top up the transformer with PCBs, and continues maintenance only to ensure that the PCBs in it meet the technical standards or specifications for dielectric quality, and only while the transformer is in good condition and does not leak, until it is cleaned, taken out of use or removed under VLAREMA.","evidenceIds":["e9","e10","e11"]},"conditions":[{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1); rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2).","evidenceIds":["e4","e6"]},{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Applies only to transformers containing PCBs or PCTs that the exception of § 2, first sentence, keeps in use: those that may still be used under VLAREMA art. 5.2.8.5 § 2 (stated in lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712, including that the 31 December 2025 removal date of that paragraph has passed). For them the rules of § 1 continue to apply and the § 2 conditions apply in addition.","evidenceIds":["e7","e8"]},{"text":"§ 2, 5° applies without prejudice to VLAREMA as regards PCBs and concerns existing transformers that contain PCBs (the text names PCBs, not PCTs).","evidenceIds":["e9"]},{"text":"The maintenance limit lasts until the transformer is cleaned, taken out of use or removed under VLAREMA.","evidenceIds":["e11"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The classification list is annex 1 of VLAREM II; its archived rubric 12.2 (version from 3 November 2026, quoted from the VLAREM II consolidation) classifies the use of transformers with an individual nominal power of more than 1000 kVA in class 2 (12.2, 2°); 12.2, 1° is shown as \"...\" (no entry) and mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2 (also stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7). Rubric 12 also covers electricity production (12.1) and other installations; whether a transformer forming part of such an installation falls under chapter 5.12 was not established. Transformers of 100 kVA to 1000 kVA, and mobile site transformers of 100 kVA or more, fall under Part 6, chapter 6.13 (art. 6.13.1.1, 1° and 2°), which has its own PCB rules in art. 6.13.2.2 (lk-61918ca0-8c5b-40d3-840a-f1462164a8a3); whether a given transformer is classified was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","Not archived or read: the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs, which applies alongside (art. 5.12.0.2 § 1, opening words). \"Toezichthouder\" is rendered as the supervising officer; who that is for a given installation was not checked.","Grouping: the topping-up ban (5°, 1°) and the maintenance limit (5°, 2°) are kept together because they bind the same actor on the same trigger (maintenance of an existing transformer containing PCBs in the § 2 group) and both restrict what that maintenance may do; topping up is one form of the maintenance that 5°, 2° limits. The kind is prohibition because 5°, 1° states \"is verboden\" and 5°, 2° allows maintenance \"uitsluitend\" for one aim. \"Existing\" is not defined in the article and its reference date was not established. The technical standards or specifications for dielectric quality are not named and were not read.","For Flie: relevant only to a company that operates a classified transformer at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker. The PCB content of a given transformer is a fact Flie cannot establish.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w6-r2c-fix): atomic successor of lk-2c7c762d-bb23-4f66-bad4-284f64ad022f, split because the blind final review run-lr5-opus-w6-r2b-fin-a raised for the parallel record lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 (art. 6.13.2.2) a MAJOR ATOMICITY finding (the five § 2, 1° to 5° obligations bundled with the ban), which the orchestrator applied to this record of the same structure. This successor holds § 2, second sentence, 5° (the topping-up ban and the maintenance limit for existing PCB transformers) only. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c7c762d-bb23-4f66-bad4-284f64ad022f","evidenceIds":["e8","e9"],"note":"Atomic successor for § 2, second sentence, 5° (the topping-up ban and the maintenance limit for existing PCB transformers)."},{"type":"DEPENDS_ON","target":"lk-635c6e28-07d0-43d3-9f7b-3dfae4cc4712","evidenceIds":["e7","e8"],"note":"The § 2 conditions apply only to the PCB or PCT transformers that the § 2 exception to the ban keeps in use; the ban and its exception are stated in the target."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e6","e1","e12","e13"],"note":"Start of the archived version of art. 5.12.0.2, which contains the rule. The classification list (annex 1, rubric 12.2), quoted only for the scope, is printed in its version from 3 November 2026; for rubric 12 the decree of 1 October 2026 changed rubrics 12.1.1, 12.1.2 and 12.4 and added 12.6, not 12.2. Art. 185 of the decree of 16 May 2014 already contains the quoted text of § 2, so an earlier version applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da

- inputSha256: `2835d011b78b1c2852cf63c85a10d3f8b13ba34b55cef4a1d57ec6137479252a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1ba9f9e5ad6c1e3d257ebee9 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (cited), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (context), flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-50ca56debf9bff3ee6f6d3e6 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cba20cf5cf78c6199a40f950 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cadb7acb5f5a4f97f3e6ad4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9d68b68cc44c9fbc8b5a936e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-20217c57889545f753ad4156 (context), flemish-permit-government-decree-2015/p-614841ccf2147ee7a5e6c208 (context), flemish-permit-government-decree-2015/p-507b1da4e4fc1d9e5c39fd1f (cited), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da","kind":"obligation","title":"VLAREM II art. 5.17.3.1.8 § 1, 1° to 4° and 7° (version from 23 February 2017): unless the section expressly provides otherwise, an examination that section 5.17.3 prescribes for an installation and that an environmental expert in the discipline of tanks for gases or dangerous substances carries out covers the EC declaration of conformity, certificates and instructions the operator presents; compliance with the section, the special permit conditions and all other requirements for good and safe operation; a leak test of the whole installation under a code of good practice (not for compressed-air installations, and at commissioning not for parts with an EC declaration); and a check of the state of preservation and corrosion protection; the expert then draws up the certificate of art. 5.17.3.1.9","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-cba20cf5cf78c6199a40f950","quote":"1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-cba20cf5cf78c6199a40f950","quote":"2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-cba20cf5cf78c6199a40f950","quote":"3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-cba20cf5cf78c6199a40f950","quote":"4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie."},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9d68b68cc44c9fbc8b5a936e","quote":"7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op."},{"id":"e17","sourceId":"flemish-permit-government-decree-2015","passageId":"p-507b1da4e4fc1d9e5c39fd1f","versionId":"1284029","versionStart":"2017-02-23","quote":"In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" telkens vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The environmental expert in the discipline of tanks for gases or dangerous substances who carries out an examination prescribed in section 5.17.3; the operator presents the documents.","evidenceIds":["e2","e3"]},"action":{"text":"Examine the EC declaration of conformity, certificates and instructions; check compliance with the section, the special permit conditions and safe-operation requirements; leak-test the whole installation; check preservation and corrosion protection; draw up the certificate of art. 5.17.3.1.9.","evidenceIds":["e3","e4","e5","e7","e8"]},"conditions":[{"text":"Applies to the examinations that section 5.17.3 prescribes for certain installations, unless the section concerned expressly provides otherwise.","evidenceIds":["e2"]},{"text":"The expert also checks that the installation's good operation is not endangered by its layout, the intended conditions of use or any other visible defect (2°, second sentence, read and summarised).","evidenceIds":["e4"]}],"exceptions":[{"text":"No leak test for compressed-air installations; at commissioning, no leak test on parts or an assembly for which an EC declaration of conformity is available.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Article version recorded as in force from 23 February 2017.","evidenceIds":["e1"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…). The Codex Vlaanderen consolidation on 9 December 2026 showed art. 5.17.3.1.8 (version from 23 February 2017) and art. 5.17.3.3.8 (version from 5 September 2016) as current; the Official Gazette amending decrees were not read.","Passages p-8993d9f3bf3c2c1964d12c1c, p-bb7d19af952fe53e9c986cc0 and p-186a4a6b2618825fd93c0fc6. Read and not claimed here: the internal examination at (re)commissioning and when it may be omitted (point a)), the periodic internal/external rules by tank type (point b), in lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa), the expert's change of internal-examination intervals (lk-737da11e-2b31-4aaf-8f62-630cf0dd7cb7), the alternative examination methods and their certificate, extra examinations of heavily corroded tanks, the checks of buried tanks (lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8), the safety-device check of 5° (lk-eebadd1d-c24b-4c03-ab25-849e8debb100) and the pressure test of 6°. The intervals of § 2 are stated in lk-ddee66b7-4a51-492c-a506-62c2b523b05f.","Which installations section 5.17.3 subjects to an expert examination was not mapped article by article; art. 5.17.3.3.8 does so for fixed tanks and art. 5.17.3.3.16 (lk-cf907de1-0cbd-4a17-a514-f7dfec18d9fa) requires an expert report before a fixed-tank store is put into service. Negative scenario: a store for which the section prescribes no expert examination is not covered; a section that expressly provides another content displaces this list.","For Flie: a depot or site gas tank record could hold the expert's certificate as a document; Flie must not claim that an examination was complete or that a store complies.","LR5 improvement 2026-12-11 (Opus, run-lr5-opus-w1-dfc7-imp): split from the compound record lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5, which two blind Opus initial reviews (run-lr5-opus-w1-dfc7-a and -b) found bundled independently amendable rules with different actors, triggers and intervals; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived VLAREM II text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of art. 5.17.3.1.8 from 23 February 2017 only replaced the word \"milieuvergunning\" by the name of the new environmental permit, in sentences that this record does not state. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41

- inputSha256: `5ab4f107b91ff10e596f50623ec201b3486df5e4fa2f7ac7e5671758e563aabc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41","kind":"prohibition","title":"VLAREM II art. 5.17.3.1.2 § 3, 6° (rubric 17.1.2; rooms or places where GHS02 group 1 gases are produced, stored or handled): sewer pits and connections to the sewers are prohibited unless fitted with an air trap whose operation is ensured; the ban does not apply to compressed GHS02 group 1 gases lighter than air","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-44f7b0b850bf80cba58b0d57","quote":"6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is."},{"id":"e9","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee, for the rooms or places where GHS02 group 1 gases are produced, stored or handled. VLAREM II conditions bind the operator; workers, drivers and contractors are concerned only as persons whose conduct the operator must control.","evidenceIds":["e1","e2"]},"action":{"text":"Have no sewer pits or sewer connections in those rooms or places unless each is fitted with a working air trap.","evidenceIds":["e3"]},"exceptions":[{"text":"Sewer pits or connections fitted with an air trap whose operation is ensured are allowed.","evidenceIds":["e3"]},{"text":"The ban does not apply where the gases are compressed GHS02 group 1 gases lighter than air.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the § 3, 6° sewer rule and its two exceptions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 3, 6° (sewer pits and connections)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The decree of 3 May 2019 changed only one word in art. 5.17.3.1.2, § 3, 4°, which this record does not state, so the later version start of 1 October 2019 does not move the start of the rule. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4

- inputSha256: `47b995abd867c25f6c9fa3e9461013a1cb7517276e70a3c1c10df146b44126f1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-795791dc6947cbee9fcb35ee (context), flemish-vlarem-ii-1995/p-061c1eacd77b1e4a7d9def53 (cited), flemish-vlarem-ii-1995/p-a9fd5c596781393e2a740047 (cited), flemish-vlarem-ii-1995/p-282c01a56213940ae6d09c5a (cited), flemish-vlarem-ii-1995/p-72401a8366bf991af7c2b787 (cited), flemish-vlarem-ii-1995/p-4665d6b6ecf51740dfb890d0 (cited), flemish-vlarem-ii-1995/p-06a6caea1ef42406a007a563 (cited), flemish-vlarem-ii-1995/p-25e8493e4e545b289fb12986 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-fc588e07d75a88289acec762 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0f37bd1e13870cdc24c8480a (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-e43294f618a699345ca576ff (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-a37af61f8057a82bb75c3cac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9e83430645bba77de4abed0d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-16746fee9b8c03df6be0f867 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f29006906552aea97d8e05dc (context), flemish-environment-amendment-decree-2016-03-18/p-1b810d86f53e69ecf72c6e68 (context), flemish-environment-amendment-decree-2016-03-18/p-e8b10f70df0296d769602bb3 (cited), flemish-environment-amendment-decree-2016-03-18/p-f4d872eaa6d532a0dfec9302 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4","kind":"obligation","title":"VLAREM II art. 5.17.3.2.6 (closed stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): a closed store has a resistant, impermeable floor that keeps the containers stable; it is not set up in a basement nor under or above inhabited rooms; for all gases its floor is nowhere below the adjoining ground and has no openings, cavities or gutters, also within the separation-distance zone; any roof over group 1 gases is non-combustible and at most 20 % translucent self-extinguishing material; the rooms are built entirely of non-combustible materials, their walls meet art. 5.17.3.2.2, doors open outwards (non-combustible rolling panels or shutters allowed if the panels, shutters or store have one or more outward-opening doors), windows are fixed with wired glass, screens or walls around storage zones reach the ceiling or are at least 3 m high and 1 m above the cylinders; effective ventilation through openings to the outside near the floor and at the top of each compartment, fitted with non-combustible grilles","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-061c1eacd77b1e4a7d9def53","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.6.. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-061c1eacd77b1e4a7d9def53","versionStart":"2015-06-01","quote":"Bouw van de gesloten opslagplaatsen"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9fd5c596781393e2a740047","versionStart":"2015-06-01","quote":"§1. De vloer van de opslagplaats bestaat uit een weerstandbiedend en ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-282c01a56213940ae6d09c5a","versionStart":"2015-06-01","quote":"§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-282c01a56213940ae6d09c5a","versionStart":"2015-06-01","quote":"De vloer van de opslagplaats mag over zijn hele oppervlakte evenmin lager gelegen zijn dan het belendende terrein en mag noch openingen, noch holten of geulen bevatten. Deze voorschriften gelden eveneens binnen de zone afgebakend door de scheidingsafstanden, vermeld in artikel 5.17.3.2.4."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-72401a8366bf991af7c2b787","versionStart":"2015-06-01","quote":"§3. Als de gesloten opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"§4. De lokalen die als gesloten opslagplaatsen dienen, zijn volledig gebouwd uit onbrandbare materialen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De wanden van de lokalen die dienst doen als gesloten opslagplaats beantwoorden aan de voorschriften van artikel 5.17.3.2.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De deuren draaien naar buiten open. Het gebruik van rollende panelen of rolluiken is nochtans toegelaten op voorwaarde dat ze onbrandbaar zijn en dat deze panelen, rolluiken, of de opslagplaats een of meer deuren bevatten die aan het hiervoor vermeld voorschrift voldoen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De vensters hebben vaste ramen met gewapend glas."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De veiligheidsschermen, tussenschotten of muren rondom de stockeringszones, reiken ofwel tot aan de zoldering of hebben een minimale hoogte van drie meter en overstijgen de gasrecipiënten met ten minste een meter."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06a6caea1ef42406a007a563","versionStart":"2015-06-01","quote":"§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-061c1eacd77b1e4a7d9def53","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.6.. (vanaf 2015-06-01)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e23","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e24","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-0f37bd1e13870cdc24c8480a","quote":"§1. De vloer van de opslagplaats bestaat uit een weerstandbiedend en ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is."},{"id":"e25","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-e43294f618a699345ca576ff","quote":"§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen."},{"id":"e26","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-e43294f618a699345ca576ff","quote":"De vloer van de opslagplaats mag over zijn hele oppervlakte evenmin lager gelegen zijn dan het belendende terrein en mag noch openingen, noch holten of geulen bevatten. Deze voorschriften gelden eveneens binnen de zone afgebakend door de scheidingsafstanden, vermeld in artikel 5.17.3.2.4."},{"id":"e27","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9e83430645bba77de4abed0d","quote":"§4. De lokalen die als gesloten opslagplaatsen dienen, zijn volledig gebouwd uit onbrandbare materialen."},{"id":"e28","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-16746fee9b8c03df6be0f867","quote":"§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald."},{"id":"e29","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-e8b10f70df0296d769602bb3","versionStart":"2016-09-05","quote":"In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer \"5.6.2.3.6\" vervangen door het artikelnummer \"5.6.1.3.6\", de zinsnede \"5.7.1.4, § 2\" vervangen door de zinsnede \"5.7.1.4, § 1\" en wordt de zinsnede \"5.17.4.1.16, §§ §§ 3, 4, 5, 6\" vervangen door de zinsnede \"5.17.4.1.16\"."}],"actor":{"text":"The operator of a closed store of an installation of rubric 17.1.2.1 (dangerous gases in portable containers).","evidenceIds":["e1","e2","e13","e14"]},"action":{"text":"Sets up and builds the closed store as prescribed in §§ 1 to 5.","evidenceIds":["e3","e4","e5","e7","e12"]},"conditions":[{"text":"Floor: resistant and impermeable material, laid so that the containers are stable.","evidenceIds":["e3"]},{"text":"Location: not in a basement, nor under or above inhabited rooms.","evidenceIds":["e4"]},{"text":"For every closed store, whatever the gas group, the floor is over its whole surface not lower than the adjoining ground and has no openings, cavities or gutters; these rules also apply within the zone bounded by the separation distances of art. 5.17.3.2.4. Unlike art. 5.17.3.2.5 § 2 for open stores, the text has no rainwater-drain exception.","evidenceIds":["e5"]},{"text":"If the closed store contains group 1 gases (GHS02, art. 5.17.3.1.1 § 4), any roof is of non-combustible materials and at most 20 % translucent, self-extinguishing material.","evidenceIds":["e6","e15"]},{"text":"The rooms are built entirely of non-combustible materials and their walls meet the safety-screen requirements of art. 5.17.3.2.2.","evidenceIds":["e7","e8"]},{"text":"Doors open outwards; windows have fixed frames with wired glass.","evidenceIds":["e9","e10"]},{"text":"Safety screens, partitions or walls around the storage zones reach the ceiling or are at least three metres high and at least one metre above the gas containers.","evidenceIds":["e11"]},{"text":"Effective ventilation: openings to the outside air near the floor and in the upper part of each compartment, fitted with non-combustible lattice or grilles, their place and size set judiciously according to the storage capacity.","evidenceIds":["e12"]}],"exceptions":[{"text":"Rolling panels or roller shutters are allowed instead of outward-opening doors if they are non-combustible and the panels, shutters or the store include one or more doors that open outwards.","evidenceIds":["e9"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Roof: at most 20 % translucent; screens around storage zones at least 3 m high and at least 1 m above the containers, unless they reach the ceiling.","evidenceIds":["e6","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.6 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified, and in which class, is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2. Art. 3.2.3.3 makes existing storage of dangerous products meet the stricter provisions relating to the CLP adaptation from 1 June 2016 where running permit conditions are less strict (no article of subsection 5.17.3.2 is in its 1 June 2018 list), and art. 3.2.3.2 keeps stricter running conditions in force. Whether this article is such a CLP-adaptation provision for a given store, and whether other transitional rules exist, was not established and stays unknown.","The size of the ventilation openings is not quantified in the text ('oordeelkundig bepaald'); no figure may be inferred.","For Flie: a company's depot cylinder store is the operator's installation; Flie can at most show this rule as advice next to the depot record the office keeps (classification, permit reference, expert certificates). Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-3ddd2dff-ede9-4733-8c31-a435c88180b5, which bundled five separately amendable articles of subsection 5.17.3.2 (arts. 5.17.3.2.2 and 5.17.3.2.5 to 5.17.3.2.8); this record states art. 5.17.3.2.6 only, with its scope and the transitional rules. The original keeps its text and history.","Research package rq-ae972fa64189d2e143722ade5af75d27 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3ddd2dff-ede9-4733-8c31-a435c88180b5","evidenceIds":["e1","e3","e4","e7","e12"],"note":"Successor of the compound original for one article, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e18","e19","e20","e21","e22","e16","e23","e24","e25","e26","e27","e28","e29"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 5 September 2016 is that of the transitional art. 3.2.3.3, where the decree of 18 March 2016 corrected only article references. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad103d66-5e0a-4c98-8d81-5466b31836f5

- inputSha256: `1d412191e84a9028f6ba63649163005bdb6630d2ae3cb1157ebc12b73ee9a3ce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4acc2d03097c79794222a8fd (cited), flemish-vlarem-ii-1995/p-0cbae62d7d4799dc5c4d23f5 (cited), flemish-vlarem-ii-1995/p-2feab78aec65e01d76dafc70 (cited), flemish-vlarem-ii-1995/p-3f4f13bac2b517e2a2012906 (cited), flemish-vlarem-ii-1995/p-7092cbc74343af72c257c494 (cited), flemish-vlarem-ii-1995/p-57bd58de6c89a0dc0bd54b02 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-4f1d3b51e3592d302c7c675f (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-fee2f6996f72f27854259829 (context), flemish-vlarem-ii-1995/p-f16ca438af7bda20adcfe51a (cited), flemish-vlarem-ii-1995/p-188b0e9bbc75f28e172a96a6 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d01a909bb3d0d15b0cda6cb9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1cb3c5d0cd053e7b65ec7c94 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-ed648ba0f06d2aaade19a7d8 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8750d8b2ec452525f926c259 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-08c00d79f6821aa0c938c84c (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d662304ef38718d482b98013 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8da3ef28a6ed45f73dcf409a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-ff341806cdbf251482f1705d (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-fc99d498a50aa92321d7a38a (context), flemish-permit-government-decree-2015/p-543c2120b346b0b472040634 (context), flemish-permit-government-decree-2015/p-47fb471020fccadd1f14c93f (cited), flemish-permit-government-decree-2015/p-1b9588f23a6923c819a8bd22 (cited), flemish-permit-government-decree-2015/p-892e00e5c9ae2092a53a56d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad103d66-5e0a-4c98-8d81-5466b31836f5","kind":"obligation","title":"VLAREM II art. 5.17.4.2.3 (underground tanks for dangerous liquids, rubric 17, subsection 5.17.4.2): the vent pipe ends in the open air at least 3 m above ground and at least 3 m from any opening of a room and from third-party plot boundaries, not under building parts such as roof overhangs, with measures against water ingress; this does not apply to group 2 stores not part of a vehicle fuel dispensing installation, whose vents must not cause excessive nuisance, in particular when the tanks are filled; group 1 stores close the air inlet and outlet with a flashback-preventing system; whether the exemptions for existing tanks (art. 5.17.4.2.11 § 3) and for tanks first classified on 1 June 2015 (art. 5.17.4.2.12 § 1) reach these rules is not settled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0cbae62d7d4799dc5c4d23f5","versionStart":"2015-06-01","quote":"ART. 5.17.4.2.3. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2feab78aec65e01d76dafc70","versionStart":"2015-06-01","quote":"§1. De ontluchtingsleiding mondt uit in de open lucht op ten minste 3 meter hoogte boven het maaiveld en op minstens 3 m van elke opening in een lokaal en de grenzen van de percelen van derden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2feab78aec65e01d76dafc70","versionStart":"2015-06-01","quote":"De plaatsing van de monding van ontluchtingspijpen onder constructiegedeelten, zoals bijvoorbeeld dakoversteken, is verboden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2feab78aec65e01d76dafc70","versionStart":"2015-06-01","quote":"Alle nodige maatregelen worden getroffen om waterinfiltratie te vermijden via de ontluchtingsleiding."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f4f13bac2b517e2a2012906","versionStart":"2015-06-01","quote":"§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f4f13bac2b517e2a2012906","versionStart":"2015-06-01","quote":"Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7092cbc74343af72c257c494","versionStart":"2015-06-01","quote":"§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4acc2d03097c79794222a8fd","versionStart":"2015-06-01","quote":"§5. Met behoud van de toepassing van deze afdeling voldoen de opslagplaatsen voor benzine en de bijbehorende installaties aan subafdeling 5.17.4.4 en subafdeling 5.6.3.2."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0cbae62d7d4799dc5c4d23f5","versionStart":"2015-06-01","quote":"ART. 5.17.4.2.3. (vanaf 2015-06-01)"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f16ca438af7bda20adcfe51a","versionStart":"2015-06-01","quote":"ART. 5.17.4.2.1. (vanaf 2015-06-01)"},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e30","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e31","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1cb3c5d0cd053e7b65ec7c94","quote":"§1. De ontluchtingsleiding mondt uit in de open lucht op ten minste 3 meter hoogte boven het maaiveld en op minstens 3 m van elke opening in een lokaal en de grenzen van de percelen van derden."},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8750d8b2ec452525f926c259","quote":"§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet."},{"id":"e33","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-8da3ef28a6ed45f73dcf409a","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:\n1° in paragraaf 5, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;\n2° in paragraaf 5, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;\n3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;\n4° in paragraaf 6, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”."},{"id":"e34","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-ff341806cdbf251482f1705d","versionStart":"2025-01-01","quote":"In artikel 5.17.4.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:\n1° In paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;\n2° In paragraaf 2, 2°, worden de woorden “de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;\n3° in paragraaf 3, eerste lid, word het woord “lekdetectie” vervangen door het woord “lekdetectieysteem”;\n4° in paragraaf 3, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”."},{"id":"e35","sourceId":"flemish-permit-government-decree-2015","passageId":"p-47fb471020fccadd1f14c93f","versionId":"1284046","versionStart":"2017-02-23","quote":"In artikel 5.17.4.2.11, § 1, tweede lid, § 2, eerste en tweede lid, en § 5, inleidende zin, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e36","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1b9588f23a6923c819a8bd22","versionId":"1284047","versionStart":"2017-02-23","quote":"In artikel 5.17.4.2.12, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator of an installation in rubric 17 that stores dangerous liquids in underground tanks (section 5.17.4, subsection 5.17.4.2).","evidenceIds":["e1","e8"]},"action":{"text":"Fits the vent pipe as prescribed and, for group 1 liquids, closes the air inlet and outlet with a flashback-preventing system.","evidenceIds":["e2","e7"]},"conditions":[{"text":"The vent pipe ends in the open air at least 3 m above ground level and at least 3 m from any opening of a room and from third-party plot boundaries (§ 1).","evidenceIds":["e2"]},{"text":"The vent outlet may not be placed under building parts such as roof overhangs, and all necessary measures prevent water entering through the vent pipe (§ 1).","evidenceIds":["e3","e4"]},{"text":"For group 1 liquids the air inlet and outlet system is closed with a system that prevents flashback (§ 3).","evidenceIds":["e7"]},{"text":"Without prejudice to this section, petrol stores and their installations also meet subsection 5.17.4.4 and subsection 5.6.3.2 (art. 5.17.4.2.1 § 5; not analysed here).","evidenceIds":["e22"]}],"exceptions":[{"text":"Short-term storage connected with transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer between modes in ports, on quays or in rail yards, is not subject to these rules; stores in ports, along quays or in rail yards intended for regular short-term storage of such products are subject to them (art. 5.17.4.1.2 § 2).","evidenceIds":["e9","e10"]},{"text":"§ 1 does not apply to vent pipes of stores of group 2 liquids that are not part of a fuel dispensing installation for motor vehicles; for those stores the siting and height of the vent outlets must not cause excessive nuisance to the neighbourhood, in particular when the tanks are filled (§ 2).","evidenceIds":["e5","e6"]},{"text":"Existing tanks: for groups 1 and 2, tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993, and gas oil or heating oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995; for group 3, tanks permitted on 1 May 1999 (or with a renewal application then pending); they stay existing tanks when the permit is renewed (art. 5.17.4.2.11 §§ 1-2). Art. 5.17.4.2.11 § 3 disapplies the distance and ban rules and the provisions on the construction and installation of the tanks, their pipes and filling point; the 3 m distances and the overhang ban of § 1 may be distance and ban rules, but whether the vent and flame-arrester rules as a whole are covered is not settled by the text. A replacement tank meets all rules of the decree except the separation distances (§ 7).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Underground tanks not classified before 1 June 2015 and classified from that date in rubric 17.2 or 17.3 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.17.4.2.12 § 1); whether that reaches the vent and flame-arrester rules is not settled. Tanks permitted before 1 June 2015 under the old rubrics 17.2/17.3 that became subject to stricter conditions follow the same transitional provisions as far as those stricter conditions are concerned (§ 6).","evidenceIds":["e20","e21"]}],"timing":[{"text":"Art. 5.17.4.2.3 recorded as in force from 1 June 2015; arts. 5.17.4.2.11 and 5.17.4.2.12 from 1 January 2025.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Vent outlet at least 3 m above ground and at least 3 m from room openings and third-party plot boundaries.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-15 (final-review split): successor of lk-f7addf79-5743-4b09-b250-dbf2cb71dd60, which joined arts. 5.17.4.2.1 and 5.17.4.2.3; the blind final reviews (run-lr5-opus-w6-3275dep-fin-a and -b) found independently amendable requirements whose existing-tank exemptions reach differently. Quotations are copied unchanged from the original and checked against VLAREM II text lines 14169-14259 and 41994-42077.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (SHA-256 1acee144…). Arts. 5.17.4.2.1 and 5.17.4.2.3 are recorded in force from 1 June 2015 and arts. 5.17.4.2.11 and 5.17.4.2.12 from 1 January 2025, with no later version in the copy; force rests on the Codex consolidation, the Official Gazette amending decrees were not read.","The liquid groups come from art. 1.1.2 (context passage p-e8ce2e1eb0d0e72cd9d78dae): group 1 is flammable liquids of CLP hazard categories 1-3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02 and liquid fuels and petroleum products marked with GHS02, with a flash point of 55 °C or more; group 3 is other liquids with at least one hazard pictogram. For liquid fuels only pictogram GHS02 is taken into account in this section (art. 5.17.4.1.2 § 1). The classification follows the product's label and safety data sheet; Flie classifies nothing.","Art. 3.2.3.3 (p-893ab63fd4143c759914c6dc, version from 5 September 2016) makes existing storage meet stricter CLP-adaptation rules from 1 June 2016 'behoudens afwijking in de desbetreffende bepalingen'; it does not name arts. 5.17.4.2.1 or 5.17.4.2.3 among the rules applying from 1 June 2018, and how it combines with arts. 5.17.4.2.11 and 5.17.4.2.12 was not analysed.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Parallel rule for rubric 6.4 liquid fuels: lk-cb794f2b-36d9-48bb-9311-8f6968149d5e (art. 5.6.1.2.3)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f7addf79-5743-4b09-b250-dbf2cb71dd60","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.4.2.3 (vent pipes and flame arresters)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36"],"note":"Art. 271 of the Flemish decree of 16 May 2014 replaced section 5.17.4 from 1 June 2015 and already contains the quoted wording of this rule. The versions of 1 January 2025 are those of the exemption articles 5.17.4.2.11 and 5.17.4.2.12; the decree of 6 September 2024 changed there only words about overfill and leak-detection systems, not the quoted exemptions. The new name of the environmental permit in those exemptions dates from 23 February 2017. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce

- inputSha256: `5cde18f56710f71fbc8029abd08dd595601aadfe93dfe94319a1e61498906e94`
- dependencyDigests: `{"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "6bc568f09f6132ca304fc2625dbfb35ff917df729a186e8e2114948dd3283f58"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (context), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9b303f9b15233dca8441192b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 1, 2° (installations of rubric 12; version from 12 December 2022): transformers and shunt reactors are protected against the ingress of rainwater or groundwater","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"2° de transformatoren en shuntreactoren zijn beschermd tegen het binnendringen van regenwater of grondwater;"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-808ae771f55caffc4c0af464","versionStart":"2026-11-03","quote":"69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;\n71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;\n72° er wordt een rubriek 12.6 toegevoegd"}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that has transformers or shunt reactors.","evidenceIds":["e2","e4"]},"action":{"text":"Protects the transformers and shunt reactors against the ingress of rainwater or groundwater.","evidenceIds":["e6"]},"conditions":[{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The archived copy of the list states that mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 (stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7); the lower threshold of rubric 12.2, 1° is shown only as \"...\" in the extraction, and rubrics 12.1 to 12.6 were not read in full here. Whether a given transformer or shunt reactor is classified in rubric 12, or falls instead under art. 6.13.1.1 and art. 6.13.2.2 (lk-222bbab8-d91c-4b3c-afc5-14136ee818d9), was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","The text sets no method or test for the protection; how it is achieved for a given installation was not checked.","For Flie: relevant only to a company that operates a classified transformer or shunt reactor at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind final reviews run-lr5-opus-w6-92482-fin-a and -b): split from lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b, which joined the PCB/PCT prohibition of art. 5.12.0.2 § 1, 1° with its § 2 regime and the three construction obligations of § 1, 2° to 4°; this record states art. 5.12.0.2 § 1, 2° only, with the chapter scope, the rubric 12.2 site exclusion and the transitional rules. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b","evidenceIds":["e1","e3"],"note":"Successor of the compound record for one rule of art. 5.12.0.2, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e5","e1","e7"],"note":"Start of the archived version of art. 5.12.0.2, which contains the rule. The classification list (annex 1, rubric 12.2), quoted only for the scope, is printed in its version from 3 November 2026; for rubric 12 the decree of 1 October 2026 changed rubrics 12.1.1, 12.1.2 and 12.4 and added 12.6, not 12.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1b318abc-476d-4c28-a902-0282c603ec68

- inputSha256: `b9c4f4dc9b5ac77ee38e226eeb85281c67dac8e3ae9b335578c4b356ee4bc88a`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3e2de0c4f4ada9c52ea3ef6d (context), flemish-vlarema-2012/p-a835f8c9af82e0e3fa81124b (cited), flemish-vlarema-2012/p-7bffe2a427e8157e565a5fa8 (context), flemish-vlarema-2012/p-f05327b10511bba4ea2bff7b (cited), flemish-vlarema-2012/p-4d118c3cc1dd61af6247c608 (context), flemish-vlarema-2012/p-6d4c26f09ff5cb027b787cfa (cited), flemish-vlarema-2012/p-9ffe088b0dabe9653ee292c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b318abc-476d-4c28-a902-0282c603ec68","kind":"threshold","title":"VLAREMA art. 4.3.3 §§ 1, 3 and 5 (version from 1 July 2024): a demolition follow-up plan drawn up by a demolition expert, and the traceability system of art. 4.3.5, are compulsory for permitted demolition, renovation or dismantling of buildings above 1000 m3 non-residential or 5000 m3 mainly residential volume (single-family houses excluded) and for permitted infrastructure demolition or maintenance above 250 m3; the plan belongs in the permit application and the approved plan in the tender and contract documents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-a835f8c9af82e0e3fa81124b","versionId":"1512908","versionStart":"2024-07-01","quote":"§1. De opmaak van een sloopopvolgingsplan volgens de standaardprocedure en de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5, is verplicht bij:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-a835f8c9af82e0e3fa81124b","versionId":"1512908","versionStart":"2024-07-01","quote":"1° sloop-, renovatie- of ontmantelingswerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m® voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m® voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-a835f8c9af82e0e3fa81124b","versionId":"1512908","versionStart":"2024-07-01","quote":"2° sloop-, renovatie- of ontmantelingswerken in het kader van infrastructuurwerken waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3 en onderhoudswerken aan infrastructuur waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-a835f8c9af82e0e3fa81124b","versionId":"1512908","versionStart":"2024-07-01","quote":"Het sloopopvolgingsplan wordt opgesteld door een deskundige zoals vermeld in paragraaf 5, vierde lid, in opdracht van de aanvrager van de omgevingsvergunning."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-f05327b10511bba4ea2bff7b","versionId":"1512908","versionStart":"2024-07-01","quote":"§3. Het sloopopvolgingsplan maakt deel uit van het vergunningsaanvraagdossier. Het conform verklaarde sloopopvolgingsplan maakt deel uit van de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten.\nHet conform verklaarde sloopopvolgingsplan maakt deel uit van de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten. In de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten wordt opgenomen dat er om een verwerkingstoelating en het sloopattest te verkrijgen, gewerkt moet worden volgens de voorwaarden, vermeld in de conformiteitsverklaring door de sloopbeheerorganisatie van het sloopopvolgingsplan."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-6d4c26f09ff5cb027b787cfa","versionId":"1512908","versionStart":"2024-07-01","quote":"De sloopdeskundige gebouwen kan de taken uitvoeren die zijn opgenomen in de uitgebreide procedure gebouwen en de verkorte procedure gebouwen, zoals bepaald in de standaardprocedure en de procedure infrastructuurwerken, en beschikt minstens over een persoonscertificaat asbestdeskundige inventarisatie als vermeld in artikel 5.4.10."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-6d4c26f09ff5cb027b787cfa","versionId":"1512908","versionStart":"2024-07-01","quote":"De sloopdeskundige infrastructuur kan de taken uitvoeren, vermeld in de procedure infrastructuurwerken, en beschikt minstens over een erkenning als bodemsaneringsdeskundige type I als vermeld in artikel 25/1 van het VLAREL, of over een persoonscertificaat asbestdeskundige inventarisatie als vermeld in artikel 5.4.10 van dit besluit."}],"actor":{"text":"The applicant for the environmental permit, who commissions the plan; the contractor works under the approved plan.","evidenceIds":["e4","e5"]},"action":{"text":"Has a demolition follow-up plan drawn up by a qualified demolition expert and applies the traceability system of art. 4.3.5 for works within scope.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Buildings: demolition, renovation or dismantling needing an environmental permit with total building volume above 1000 m3 (non-residential) or above 5000 m3 (mainly residential, single-family houses excluded).","evidenceIds":["e2"]},{"text":"Infrastructure: demolition, renovation or dismantling, and maintenance, needing an environmental permit with a volume above 250 m3.","evidenceIds":["e3"]},{"text":"The plan is part of the permit application; the approved plan is part of the tender, price-request and contract documents, which state that the conditions of the conformity declaration must be followed to obtain a processing permit and a demolition certificate.","evidenceIds":["e5"]},{"text":"A building demolition expert holds at least a personal certificate as asbestos inventory expert; an infrastructure demolition expert holds a type I soil remediation expert recognition or that asbestos certificate.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Thresholds: more than 1000 m3 non-residential building volume, more than 5000 m3 mainly residential building volume, more than 250 m3 for infrastructure works.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.3 is shown in its version 'vanaf 2024-07-01'. The extraction renders the cubic-metre sign in § 1, 1° as '®'; the meaning m3 follows from § 1, 2° and art. 4.3.3/1 § 2. Later amendments were not verified.","The content of the plan (§ 2, p-7bffe2a427e8157e565a5fa8: per waste stream the name, EURAL code, estimated quantity, location and collection method) was read as context.","For Flie: a demolition site could show whether the office recorded an approved plan and the demolition management organisation's reference; Flie must not decide the volume or whether the works are in scope.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3.3, the latest version start among the quoted passages. An earlier version may have applied before this date. Transitional rule, from a text that is not archived: art. 82 of the Flemish government decree of 2 July 2021 (read on Codex Vlaanderen) made the changes of that decree to Art. 4.3.3, among them the compulsory traceability system, apply to new permit applications from 1 July 2022 at the latest. For permits already applied for or granted they do not apply for as long as that permit runs, so works under such an older permit may fall outside this duty."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107

- inputSha256: `b9a757fc8f974cced344841af976c04db66497b1627f28d3c8244bb70e20dc96`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1c767f880e483183be49cc0f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9ce584ab38ebd8b05c81a6c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-6e2ce7b76bd8a461dacf1ea1 (context), flemish-vlarem-ii-1995/p-777020df381d12ddd1a46b58 (context), flemish-vlarem-ii-1995/p-c34eb1405cad15a0390e5756 (cited), flemish-vlarem-ii-1995/p-bdebf8379e081b0523f4f113 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107","kind":"definition","title":"VLAREM II art. 1.1.2 (version from 12 December 2026), asbestos-control definitions for chapters 2.6, 4.7 and 6.4: bonded asbestos (hechtgebonden asbest) is asbestos cement, asbestos-containing floor tiles and floor coverings, asbestos-containing bitumen and roofing products and asbestos-containing gaskets and seals whose binder is cement, bitumen, plastic or glue; all other asbestos-containing materials are non-bonded asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"DEFINITIES ASBESTBEHEERSING"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"(Hoofdstukken 2.6, 4.7 en 6.4)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"- \"asbest\": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c34eb1405cad15a0390e5756","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;\n- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;"}],"actor":{"text":"Anyone applying the asbestos provisions of VLAREM II chapters 2.6, 4.7 and 6.4 (and, unless otherwise provided, other parts of VLAREM II using the same terms), including a contractor whose site work in the Flemish Region involves asbestos-containing material.","evidenceIds":["e3","e4","e2"]},"action":{"text":"Classifies asbestos-containing material as bonded asbestos (asbestos cement, asbestos-containing floor tiles and floor coverings, asbestos-containing bitumen and roofing products, and asbestos-containing gaskets and seals whose binder is cement, bitumen, plastic or glue) or as non-bonded asbestos (all other asbestos-containing materials).","evidenceIds":["e5","e6"]},"conditions":[{"text":"'Asbestos' means the fibrous silicates actinolite, amosite (brown asbestos), anthophyllite, chrysotile (white asbestos), crocidolite (blue asbestos) and tremolite.","evidenceIds":["e7"]}],"exceptions":[{"text":"The definitions apply to the same terms in other parts of VLAREM II only 'behoudens afwijkende bepaling' (unless a provision says otherwise).","evidenceIds":["e2"]}],"timing":[{"text":"Wording of art. 1.1.2 in the version from 12 December 2026, open-ended in the archived snapshot of 13 December 2026; the wording of these two definitions is the same in the earlier archived versions (see limitations).","evidenceIds":["e1"]}],"limitations":["Source: Codex Vlaanderen consolidation of VLAREM II saved on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which shows art. 1.1.2 'vanaf 2026-12-12'.","Earlier archived versions, same wording: art. 1.1.2 in the version from 3 November to 10 December 2026 (flemish-vlarem-ii-1995 passages p-48da6d7684e6d9148a1ac489, p-c34eb1405cad15a0390e5756 and p-bdebf8379e081b0523f4f113; flemish-vlarem-ii-1995-codex-2026-12-10 p-b38620e9dce1e61cc4ae5d1c) and in the version of 11 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 p-b25b750f93d3b13ca061d548, p-4a8467fd384dbef4bc4709ef, p-5e333cf4addb5e01b23559fe). The amendments that took effect on 11 and 12 December 2026 (Flemish government decrees of 1 October 2026 and 12 September 2025) changed other definitions of the article, not these. No transitional rule for these definitions was found in art. 1.1.2. Later amendments after the 13 December 2026 snapshot were not verified.","Definitions only: the duties that use them are in VLAREM II chapters 4.7 and 6.4 (see lk-66823804-3150-4460-9b0c-8e13b858e6f9 for art. 6.4.0.1 § 1) and in the classification list (asbestos waste in bonded form, rubrics 2.1.2 e) and 2.2.1 e)). The 'use of asbestos' and 'work with asbestos-containing products' definitions of the same heading are in lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0. Federal definitions (Codex on well-being at work) and the Flemish asbestos inventory duty are separate and not substituted here.","Negative scenario: asbestos-containing material that is not one of the listed product types with a cement, bitumen, plastic or glue binder (for example sprayed asbestos insulation) is non-bonded; the classification of a specific material on site is a fact Flie cannot verify.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-18865864-784f-4fad-b28b-00cc1b85655b (bonded/non-bonded definitions), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT) and the GPT-6.2 final review chatgpt-p1020-20261214-2105 (rebind to the current version). Rebound to the version from 12 December 2026; wording checked against all three archived versions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-18865864-784f-4fad-b28b-00cc1b85655b","evidenceIds":["e5","e6"],"note":"Atomic successor for the bonded/non-bonded asbestos definitions of the compound original, rebound to the version of art. 1.1.2 from 12 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8"],"note":"Start of the oldest archived version of Art. 1.1.2 with the quoted definitions. The archived versions of 11 and 12 December 2026 have the same wording. The definitions are probably older, but no archived text shows since when. An earlier version may have applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b117bccb-a455-4145-872c-986437101363

- inputSha256: `2535c9e3f597832e23df40e175f62ada4aedc82240022201206fb045224b6776`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b117bccb-a455-4145-872c-986437101363","kind":"prohibition","title":"VLAREM II art. 5.17.3.1.2 § 3, 5° (rubric 17.1.2): storing combustible substances within 5 m of the production, storage or handling of GHS02 group 1 gases is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-44f7b0b850bf80cba58b0d57","quote":"5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);"},{"id":"e9","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee, for the rooms or places where GHS02 group 1 gases are produced, stored or handled. VLAREM II conditions bind the operator; workers, drivers and contractors are concerned only as persons whose conduct the operator must control.","evidenceIds":["e1","e2"]},"action":{"text":"Store no combustible substances within 5 m of where the gases are produced, stored or handled.","evidenceIds":["e3"]},"quantities":[{"text":"5 m from the production, storage or handling of the gases.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","How the 5 m is measured and what counts as a combustible substance ('brandbare stoffen') were not researched.","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the § 3, 5° ban on storing combustible substances within 5 m. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 3, 5° (no combustible substances within 5 m)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5","e6","e7","e8","e9"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The decree of 3 May 2019 changed only one word in art. 5.17.3.1.2, § 3, 4°, which this record does not state, so the later version start of 1 October 2019 does not move the start of the rule. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8

- inputSha256: `0365f8fbd7228424be0c7905fd284fb80d4ff8893f1c391648ad62d3a8f94a2f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1ba9f9e5ad6c1e3d257ebee9 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (cited), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (context), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (context), flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cadb7acb5f5a4f97f3e6ad4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9d68b68cc44c9fbc8b5a936e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-20217c57889545f753ad4156 (context), flemish-permit-government-decree-2015/p-614841ccf2147ee7a5e6c208 (context), flemish-permit-government-decree-2015/p-507b1da4e4fc1d9e5c39fd1f (cited), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8","kind":"deadline","title":"VLAREM II art. 5.17.3.1.8 § 1, 4° (version from 23 February 2017), additional examinations of buried gas tanks: for a buried tank with cathodic protection it suffices to have the cathodic protection checked every year by an environmental expert in the discipline of soil corrosion; for a buried tank without cathodic protection, external corrosion of the plates is examined with ultrasound or another method the expert in the discipline of tanks for gases or dangerous substances considers adequate","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Aanvullende onderzoeken voor ondergrondse houders:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9d68b68cc44c9fbc8b5a936e","quote":"Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9d68b68cc44c9fbc8b5a936e","quote":"In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-507b1da4e4fc1d9e5c39fd1f","versionId":"1284029","versionStart":"2017-02-23","quote":"In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" telkens vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator of a buried gas tank subject to expert examination under section 5.17.3 (the text is worded impersonally: 'te laten nazien'), and the environmental expert in the discipline of soil corrosion or of tanks for gases or dangerous substances.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Have the cathodic protection of a buried tank checked every year by a soil-corrosion expert; for a buried tank without cathodic protection, have the external corrosion examined by ultrasound or another adequate method.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Buried tanks with cathodic protection: yearly check of the protection by an environmental expert in the discipline of soil corrosion.","evidenceIds":["e3"]},{"text":"Buried tanks without cathodic protection: external corrosion examined by ultrasound or another method the gas-tank expert considers adequate.","evidenceIds":["e4"]}],"timing":[{"text":"Cathodic protection: checked yearly. Article version from 23 February 2017.","evidenceIds":["e1","e3"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…). The Codex Vlaanderen consolidation on 9 December 2026 showed art. 5.17.3.1.8 (version from 23 February 2017) and art. 5.17.3.3.8 (version from 5 September 2016) as current; the Official Gazette amending decrees were not read.","Passage p-186a4a6b2618825fd93c0fc6, under § 1, 4° ('additional examinations for underground tanks'). 'Volstaat het' (it suffices) is read as: the yearly check of the cathodic protection is the additional examination for buried tanks with protection, in place of the ultrasonic examination; whether it also bears on the periodic examination of § 2 is not stated. When the ultrasonic examination of unprotected tanks takes place is not stated; it is read as part of the periodic examination.","Negative scenario: an above-ground or mounded tank is not covered by these additional examinations. For Flie: a tank record could hold the yearly soil-corrosion report date with a reminder typed by the office; Flie must not claim that a protection check is valid.","LR5 improvement 2026-12-11 (Opus, run-lr5-opus-w1-dfc7-imp): split from the compound record lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5, which two blind Opus initial reviews (run-lr5-opus-w1-dfc7-a and -b) found bundled independently amendable rules with different actors, triggers and intervals; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor of the compound original, from the same archived VLAREM II text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6","e7","e8","e9","e10"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of art. 5.17.3.1.8 from 23 February 2017 only replaced the word \"milieuvergunning\" by the name of the new environmental permit, in sentences that this record does not state. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b

- inputSha256: `767c3f8135a8136b1a8e4f304c5f2fc5b8e8b28a760a44b6fb843a1e8ba8495a`
- dependencyDigests: `{}`
- passages: flemish-vlarema-art-4-3-2-2027-01-01/p-ff99c095caa90ca6ea0a3c90 (cited), flemish-vlarema-art-4-3-2-2027-01-01/p-8f488e816cd02e7ebaea103e (cited), flemish-vlarema-art-4-3-2-2027-01-01/p-7ba4de92bbc8481ebffeec65 (context), flemish-vlarema-art-4-3-2-2027-01-01/p-4b4f7ba364d27fa1d279f986 (context), flemish-vlarema-art-4-3-2-2027-01-01/p-b60a9bede5f7acf8f8692bee (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b","kind":"obligation","title":"VLAREMA art. 4.3.2 §§ 1 and 5 (version from 1 January 2027): the producer of business waste offers at least the listed streams separately and keeps them separate at collection, among them inert rubble (concrete, masonry or mixed rubble), hazardous waste, asbestos-cement and asbestos-suspect materials, wood, metal, glass, paper and cardboard, hard plastics, films, expanded polystyrene, non-tar asphalt rubble, foundation materials unfit for recycled aggregates, contaminated construction fractions, cellular concrete, plasterboard and gypsum blocks and, new from 1 January 2027, glass wool, rock wool and bituminous roofing or sealing material; construction and demolition waste is offered separately from other waste; the mixed-container exception for dry, non-hazardous construction fractions (at most 40 m2 of free space, under 40 m3 of mixed waste, or a reasoned safety-coordinator statement) is unchanged","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"§1. Tenminste de volgende bedrijfsafvalstoffen moeten gescheiden worden aangeboden door de afvalstoffenproducent en afzonderlijk worden gehouden bij de ophaling of inzameling:"},{"id":"e2","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"9° inert puin, bestaande uit betonpuin, metselwerkpuin of mengpuin;"},{"id":"e3","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"11° gevaarlijke afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"12° asbestcementhoudende afvalstoffen en asbestverdachte materialen;"},{"id":"e5","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"17° houtafval;"},{"id":"e6","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"18° metaalafval;"},{"id":"e7","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-ff99c095caa90ca6ea0a3c90","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"2° glasafval;\n3° papier- en kartonafval;"},{"id":"e8","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-8f488e816cd02e7ebaea103e","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"20° recycleerbare harde kunststoffen;\n21° geëxpandeerd polystyreen;\n22° folies;"},{"id":"e9","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-8f488e816cd02e7ebaea103e","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"25° niet-teerhoudend asfaltpuin;\n26° funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden;\n27° verontreinigde fracties bouw- en sloopafval die achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;\n28° cellenbeton;\n29° gipskartonplaten en gipsblokken;"},{"id":"e10","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-8f488e816cd02e7ebaea103e","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"Bouw- en sloopafval moet door de producent gescheiden van andere afvalstoffen worden aangeboden en gescheiden worden gehouden bij de ophaling of inzameling."},{"id":"e11","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-8f488e816cd02e7ebaea103e","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"Bouw- en sloopafval ontstaan door calamiteiten of dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd of afgevoerd moet worden zonder verdere bewerkingen, vormt hierop een uitzondering."},{"id":"e12","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:"},{"id":"e13","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;"},{"id":"e14","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;"},{"id":"e15","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;"},{"id":"e16","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;"},{"id":"e17","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;"},{"id":"e18","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-b60a9bede5f7acf8f8692bee","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16."},{"id":"e19","sourceId":"flemish-vlarema-art-4-3-2-2027-01-01","passageId":"p-8f488e816cd02e7ebaea103e","versionId":"1512906","versionStart":"2027-01-01","versionEnd":"2899-12-31","quote":"30° glaswol;\n31° rotswol;\n32° bitumineus dakbedekkingsmateriaal of afdichtingsmateriaal;"}],"actor":{"text":"The producer of business waste (afvalstoffenproducent), including a contractor producing construction and demolition waste on its sites.","evidenceIds":["e1","e10"]},"action":{"text":"Offers at least the listed business-waste streams separately and keeps them separate at collection, and offers construction and demolition waste separately from other waste.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Streams that matter on construction sites include inert rubble (concrete, masonry or mixed rubble), hazardous waste, asbestos-cement and asbestos-suspect materials, wood, metal, glass, paper and cardboard, recyclable hard plastics, expanded polystyrene, films, non-tar asphalt rubble, foundation materials that cannot be processed as recycled aggregates, contaminated construction fractions that a processor cannot sort out afterwards, cellular concrete, and plasterboard and gypsum blocks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9"]},{"text":"New in this version: glass wool (30°), rock wool (31°) and bituminous roofing or sealing material (32°) are added to the streams that must be offered and kept separately. The version that applies up to 31 December 2026 lists streams 1° to 29° only (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0).","evidenceIds":["e19"]}],"exceptions":[{"text":"Construction and demolition waste from calamities, or that must be destroyed or removed at once without further handling under other law or on the order of the police or competent authorities, need not be offered separately from other waste.","evidenceIds":["e11"]},{"text":"Different construction and demolition fractions may be put in the same container if all of these hold: the waste is construction and demolition waste coming directly from an active site; the free space for placing and loading containers is at most 40 m2, or the site produces less than 40 m3 of mixed construction and demolition waste in total, or the safety coordinator states with reasons that the fractions cannot arise separately for safety, stability, technical or worker-safety reasons; the fractions are dry and non-hazardous; and the waste is managed under subsection 5.2.16.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"Asbestos-containing or asbestos-suspect materials, contaminated construction fractions and foundation materials unfit for recycled aggregates may never be mixed under that exception.","evidenceIds":["e17"]}],"quantities":[{"text":"Mixed-container exception thresholds: free container space of at most 40 m2, or less than 40 m3 of mixed construction and demolition waste over the whole site.","evidenceIds":["e13","e14"]}],"limitations":["Written in the follow-up of 10 December 2026 to legal research P1-076 to P1-080 (docs/legal-knowledge/research-results/p1-077.md, section \"Follow-up 2026-12-10\"); no research package assigned these passages. Source: flemish-vlarema-art-4-3-2-2027-01-01 (Codex Vlaanderen open data, article version 1512906, JSON, saved on 10 December 2026), passages p-ff99c095caa90ca6ea0a3c90, p-8f488e816cd02e7ebaea103e and p-b60a9bede5f7acf8f8692bee.","Force: Codex gives this version a start date of 1 January 2027 and an end date of 31 December 2899 marked as a date still to be set by the minister (EindDatumConditie DateToBeDeterminedByMinister), so the end date in the evidence is a placeholder, not a real end. Codex also holds a further version (article version 1512907, read in the raw file of flemish-vlarema-2012 and on Codex on 10 December 2026, not saved separately and not quoted) whose start date is to be set by the minister; it adds 33° asbestos-free fibre-cement building materials (\"asbestvrije vezelcementen bouwmaterialen\") to § 1. That stream is not required until the minister sets the date. The amending decrees in the Official Gazette were not read.","Compared word for word on 10 December 2026 with the version from 1 August 2024 to 31 December 2026 (article version 1512905, quoted in lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0): § 1 gains 30° to 32°; the rest of § 1, the definition of expanded polystyrene, the paragraph on construction and demolition waste and §§ 2 to 5 read the same. Both propositions are kept because a proposition's quoted versions must overlap: one proposition per version keeps each one's period visible.","§§ 2 to 4 (contract for residual business waste, kitchen waste, joint collection of dry paper, wood, metal, hard plastics and films outside construction waste) and the other streams of § 1 are not repeated. The definition of construction and demolition waste (VLAREMA art. 1.2.1 § 2, 11°/1), subsection 5.2.16 (management of mixed construction waste, including the composition limits per 10 m3 batch) and the demolition follow-up plan of art. 4.3.3 were not read for this proposition, and whether their versions from 1 January 2027 change was not checked.","For Flie: a site's waste section could list the containers per stream, with glass wool, rock wool and bituminous roofing as separate streams from 1 January 2027, and record when the office or site lead relies on the 40 m2, 40 m3 or safety-coordinator exception, with the coordinator's statement as a document; this is an office reminder, never a block on workers, and Flie must not decide that the exception applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No real end date yet. The archived Codex version shows the placeholder 31 December 2899: this version ends on a date that the minister still has to set, when the next version adds point 33° (asbestos-free fibre-cement building materials). Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b

- inputSha256: `c2c9e313368f09f26743d76115549475e8ca62420c0b6eb4d337c98fd166459e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0e62faee8f472998d649e62a (context), flemish-vlarem-ii-1995/p-745114409d2ecd4e1fb57ce3 (cited), flemish-vlarem-ii-1995/p-759fe6654df888d87923f1b9 (context), flemish-vlarem-ii-1995/p-a4c71208efb69baa6507bc67 (context), flemish-vlarem-ii-1995/p-cd3534fa18b591974dfbb630 (cited), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-4b5e1c6d4727b069f4cd3e8d (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-3bde80c0e7226c93bd608509 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-8f04ebe11bd1d134fa6e7733 (context), flemish-vlarem-ii-1995/p-0a44de536bb30d456572d8fd (context), flemish-vlarem-ii-1995/p-c8437b6694c06c1c54a7f209 (cited), flemish-vlarem-ii-1995/p-7eec2c4875e9011de0ce37b7 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e1d0984ef03388aff71f3eed (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f1b39c97975a43e053e65 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-87edeb74789e816681aa90c8 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d069db839116c173862a5a20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b","kind":"prohibition","title":"VLAREM II art. 5.29.0.7 (blasting, subrubric 29.5.4): rooms, cabins or devices for blasting with sand or other products have effective dust capture, running during the operations and afterwards until the cloud has gone as fully as possible, and may be opened only after the cloud has gone; blasting with sand or grains containing free silica is prohibited except in closed devices nobody enters, in the open air on large surfaces or fixed structures such as building façades, ships' hulls, engineering structures and masts, or when the grains are applied as a coating; outdoor blasting of voluminous structures with steel shot or grit is exempt from the capture and opening rules; blasting linked to actual construction or demolition works is not classified in rubric 29 and so falls outside this article","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"Met betrekking tot het stralen met zand of andere produkten, als bedoeld in subrubriek 29.5.4 van de indelingslijst, dienen de volgende voorschriften in acht genomen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"2° de in sub 1° bedoelde lokalen, cabines of toestellen mogen pas na de verdwijning van de wolk worden geopend;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"4° het stralen met zand, of andere korrels, dat vrij kiezel (siliciumanhydride) bevat is verboden, behoudens wanneer:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"b) bedoelde verrichtingen in open lucht gebeuren en het om aanmerkelijk grote oppervlakten of vaste constructies gaat als: gevels van gebouwen, scheepsrompen, kunstwerken, masten, enz.;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"5° de bepalingen van 1° en 2° van dit artikel zijn niet van toepassing op het stralen van volumineuze constructies (scheepsrompen, boven- en onderbouw van schepen, kunstwerken, masten, e.d.), met staalkorrels, -grit en aanverwante producten als dat noodzakelijkerwijs in de openlucht dient uitgevoerd te worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"1° de lokalen, cabines of toestellen waar straling met zand of een ander produkt gebeurt, moeten uitgerust zijn met een doelmatig systeem om het teweeggebrachte stof op te vangen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"a) bedoelde verrichtingen gebeuren in gesloten toestellen die van zulke aard zijn dat, terwijl zij aan de gang zijn, niemand erbinnen moet of mag zijn of komen en dat het teweeggebrachte stof er niet kan uit ontsnappen en zich in de omgevingslucht kan verspreiden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"c) het zand of de korrels worden geprojecteerd op oppervlakten of voorwerpen om er een laag zulk materiaal aan te brengen en niet met het doel ze te reinigen, te decaperen, te schuren of mat te maken."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"3° de opgevangen door stof verontreinigde lucht dient, na de noodzakelijke zuivering in een doelmatige afgasbehandelingsinstallatie , in de omgevingslucht geloosd derwijze dat de van toepassing zijnde emissie- en immissievoorschriften zijn nageleefd;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"Hiervoor kunnen evenwel in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit specifieke maatregelen worden opgelegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie)"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-3bde80c0e7226c93bd608509","versionId":"1553168","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-3bde80c0e7226c93bd608509","versionId":"1553168","versionStart":"2026-11-03","quote":"29.5.4. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O\n29.5.4. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-3bde80c0e7226c93bd608509","versionId":"1553168","versionStart":"2026-11-03","quote":"29.5.4. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | T | | | A\n29.5.4. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | T | | | A\n29.5.4. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | T | B | M2 | B\n29.5.4. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | T | B | M2 | B"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8437b6694c06c1c54a7f209","versionStart":"2026-11-03","quote":"Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-e124f6fbafc4cc1bfc6c1c48","versionId":"1553168","versionStart":"2026-11-03","quote":"Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"deze opvanging moet gebeuren zolang de verrichtingen duren en voortgezet worden na de beëindiging ervan zolang het nodig is om de stofwolk die werd gevormd zo volledig mogelijk te doen verdwijnen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-745114409d2ecd4e1fb57ce3","versionStart":"2017-02-23","quote":"ART. 5.29.0.7. (vanaf 2017-02-23)"},{"id":"e19","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-87edeb74789e816681aa90c8","versionStart":"2026-11-03","quote":"136° in rubriek 29.5.4, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of a blasting installation classified under subrubric 29.5.4.","evidenceIds":["e1"]},"action":{"text":"Do not blast with sand or grains containing free silica; equip blasting rooms, cabins or devices with effective dust capture that runs while the operations last and continues afterwards as long as needed for the dust cloud to disappear as fully as possible; open them only after the cloud has disappeared; and discharge the captured air only after cleaning in a waste-gas treatment installation.","evidenceIds":["e3","e6","e17","e2","e9"]},"conditions":[{"text":"Blasting with sand or other products within subrubric 29.5.4 of the classification list. That subrubric (version from 3 November 2026) covers installations for blasting metals or metal objects or blasting with sand or other products from 5 kW installed power, and excludes the blasting of a building or another fixed structure.","evidenceIds":["e1","e11","e12","e13"]}],"exceptions":[{"text":"Point 4° only: silica blasting is allowed (a) in closed devices that nobody has to or may enter while they run and from which the dust cannot escape, (b) in the open air on considerably large surfaces or fixed structures such as building façades, ships' hulls, engineering structures and masts, or (c) when the sand or grains are projected to apply a layer of the material and not to clean, pickle, sand or matt.","evidenceIds":["e7","e4","e8"]},{"text":"Points 1° and 2° only: the capture and opening rules do not apply to blasting voluminous structures with steel shot, grit and related products where this must be done in the open air; the permit can impose specific measures for it.","evidenceIds":["e5","e10"]},{"text":"Outside the article's scope: the heading of rubric 29 (version from 3 November 2026) says that mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the execution of actual construction or demolition works is not classified in that rubric. Such blasting is therefore not an installation of subrubric 29.5.4, and this article does not reach it.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Subrubric 29.5.4 classes by installed total motive power: class 3 from 5 kW up to 200 kW when the installation lies wholly in an industrial area, or up to 100 kW when it lies wholly or partly elsewhere; class 2 above that up to 1000 kW or 500 kW; class 1 above 1000 kW or 500 kW.","evidenceIds":["e13","e14"]}],"limitations":["Subrubric 29.5.4 excludes the blasting of a building or another fixed structure, so blasting a façade on a construction site is not a classified activity under it; chapter 6.12 (art. 6.12.3 names sandblasting) covers outdoor contractor works. How point 4°, b), which names building façades, fits with that exclusion is not explained in the saved text. The subrubric rows are also quoted from the separate rubric extract (flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03, publisher version 1553168 from 3 November 2026, passage p-3bde80c0e7226c93bd608509), read on 10 December 2026; its heading row matches the row quoted from the VLAREM II copy (e11). The class figures are read from the position in the extracted table rows, which carry no column headings; the letter codes in the other columns are not claimed. Worker protection against silica dust under federal law was not read. The source shows this version of the article from 23 February 2017.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Negative scenario: a contractor sandblasting a façade as part of renovation works on a construction site is not operating a subrubric 29.5.4 installation (rubric 29 heading exclusion and the subrubric's exclusion of blasting a building or fixed structure), so this article does not apply to that work; a blasting workshop at the contractor's own depot from 5 kW installed power can be classified and is covered.","LR5 improvement 2026-12-11: added the rubric 29 heading exclusion of blasting linked to construction or demolition works (quoted from the VLAREM II copy and the rubric extract), the continued dust capture after the operations, and mapped each exception to its point. The prohibition and the capture rules share actor and trigger and each exception is now mapped, so the record is not split.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e11","e12","e13","e14","e15","e16","e18","e19"],"note":"Start of the archived version of art. 5.29.0.7, which contains the rule. The classification list (annex 1, rubric 29.5.4), quoted only for the scope, is printed in its version from 3 November 2026; for rubric 29.5.4 the decree of 1 October 2026 only added code M2 to item 3°. Earlier versions of the quoted list text were not read. An earlier version of the article may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-dc719c6bfb40c75903eb283e (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
ART. 5.12.0.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst.
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-9736552cc34ff0af1e12946b (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
ART. 5.12.0.2. (vanaf 2022-12-12)
Transformatoren en shuntreactoren
```

### flemish-vlarem-ii-1995 p-3321800c21df08a9860a0152 (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:
1° transformatoren die polychloorbifenylen (PCB's) of polychloorterfenylen (PCT's) bevatten, zoals askareltransfor-matoren, zijn verboden;
2° de transformatoren en shuntreactoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen; daartoe wordt onder de transformatoren en shuntreactoren een vloeistofdichte inkuiping voorzien die bij lek de diëlektrische vloeistof opvangt. Wanneer het gaat om een bestaande transformator dient voormelde inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-45df23815e2ad8b4fc5a0050 (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt. Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;
3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren door een firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:
1° het bijvullen van transformatoren met pcb's is verboden;
2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-329b06dbff83aec5966ce0bf (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
12. | Elektriciteit
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
| b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
3° | meer dan 10.000 kVA | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
| b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
| 3° | meer dan 10.000 kW | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
1° | ...
2° | meer dan 1000 kVA | 2 | T
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (context by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (cited by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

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

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9b303f9b15233dca8441192b (context by lk-9981e677-e7f0-4971-8ebd-c498a60a5f2e, lk-a5f51886-3a23-4f97-8aa5-82601328c5f8, lk-adccbd4f-5343-4c40-8df8-b63d7e2ce3ce)

```text
73° in rubriek 13.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
74° In rubriek 14, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
75° rubriek 16.1 wordt vervangen door wat volgt:
“
16.1. | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
| 1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
| 2° de productie van waterstof door elektrolyse met een productiecapaciteit van:
| a) tot en met 1 ton per dag | 3
| b) meer dan 1 ton per dag tot en met 10 ton per dag | 2
| c) meer dan 10 ton per dag tot en met 50 ton per dag | 1 | | B | M2
| d) meer dan 50 ton per dag | 1 | M,X | A | M1 | O,S
| 3° overige, met een productiecapaciteit van:
| a) 1 Nm3/h tot en met 10 Nm3/h | 3
| b) meer dan 10 Nm3/h tot en met 100 Nm3/h | 2
| c) meer dan 100 Nm3/h | 1 | | A | M2 | B
”;
76° in rubriek 16.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
77° in rubriek 16.3, 3°, wordt aan kolom 6 de code “M1” toegevoegd;
78° in rubriek 16.4, 1°, wordt aan kolom 6 de code “M2” toegevoegd;
79° in rubriek 16.5 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-b3784556879cdd56a2093b1d (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§7. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.
Als de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-3c832ac7891231cca154d487 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§8. Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut.
```

### flemish-vlarem-ii-1995 p-b89317f59c41315858f20f74 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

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

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-15b4bbeda9a32261ab668309 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 139. In artikel 5.17.4.1.13, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 2 opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-ff884da24ba96705afeb1266 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 140. In artikel 5.17.4.2.4, § 5, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-e4a5d4271f93c39334eca002 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 141. In artikel 5.17.4.2.5, § 8, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-389f486674bfcbbc59457b10 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 142. In artikel 5.17.4.2.8 van hetzelfde besluit ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt punt 1° vervangen door wat volgt:
"1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;";
2° in paragraaf 1, 9°, wordt de zinsnede "5.17.4.2.11, § 5, tweede en derde lid" vervangen door de zinsnede "5.17.4.2.11, § 6";
3° aan paragraaf 1 wordt een punt 10° toegevoegd, dat luidt als volgt:
"10° een onderzoek van de goede staat van de koolwaterstofafscheider.";
4° in paragraaf 2, 5°, wordt de zinsnede "ingegraven enkelwandige houders bij een overdruk van minstens 30 kPa gedurende minimum 1 uur" vervangen door de zinsnede "ingegraven enkelwandige houders gedurende ten minste één uur bij een overdruk van minstens 30 kPa".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-0e91d2cbf37216562c5d112d (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
De inrichtingen voor het ontvetten van metalen of voorwerpen uit metaal met organische oplosmiddelen die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek.
[...]
1° gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 ° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied
2) 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
2° andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied
2) 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. v) stookinstallaties zonder elektriciteitsproductie, met een totaal warmtevermogen van maximaal:
1) 300 kW tot en met 2000 kW als de inrichting
i) volledig gelegen is in een industriegebied
ii) gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas
2) 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in 1) 43.1 het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
opmerkingen:
De stookinstallaties die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek.
[...]
1° a) 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas
b) 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas
c) 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b)
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-c61c841647ac93461b6b400e (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 306. Dit besluit treedt in werking op 1 oktober 2019.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-e0192d1e9090e499022cbdb4 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 307. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, en de Vlaamse minister, bevoegd voor de landbouw, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N. Bijlagen.
(Beeld niet opgenomen om technische redenen, zie B.St. van 26-09-2019, p. 88895)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8fcb5461c60195d54e4513d3 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART 32. (vanaf 2025-01-01)
In artikel 5.17.4.2.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:
“§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-027b04894b0dd4a6daf91966 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART 33. (vanaf 2025-01-01)
In artikel 5.17.4.2.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e0c19538501f2c090de0ecbb (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART 34. (vanaf 2025-01-01)
In artikel 5.17.4.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 10 februari 2017 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d64add1b5dc1e4c50ff618aa (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
ART 35. (vanaf 2025-01-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc688c7f6579dc8c51b30155 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7dc5d8d52b58cae05b497935 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-23bf2e83a9fc40201d540110 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
Art. 5.17.4.2.5. §1. De opslag in houders geplaatst in een groeve is alleen toegelaten in:
1° enkel- of dubbelwandige metalen houders die vervaardigd zijn volgens bijlage 5.17.2;
2° houders uit gewapende thermohardende kunststoffen die vervaardigd zijn volgens bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders; dit opslagsysteem wordt aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder; een kopie van het attest wordt door de exploitant bezorgd aan de afdeling,bevoegd voor milieuvergunningen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5894321e730346c046fa7e02 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§7. Tenzij anders vermeld in de milieuvergunning, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.
Als de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-34b6335e493a5c5abb9e05d4 (cited by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§8. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer wordt beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5efbec4bf3989b8fbc0f3dd5 (context by lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93)

```text
§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-ac30620cb234643a5700ce14 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 2. De exploitant is ertoe gehouden een voldoende verzekering aan te gaan inzake burgerlijke aansprakelijkheid.
```

### flemish-vlarem-ii-1995 p-7b395f0fd83c866e1c5777d0 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 3. Een afschrift van alle vergunningen waarover de inrichting beschikt en het goedgekeurde werkplan, worden, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder. Het register en de resultaten en/of verslagen van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voorgeschreven metingen en analyses worden ter beschikking gehouden van de toezichthouder en van de Openbare Vlaamse Afvalstoffenmaatschappij en dat gedurende de volledige periode van de uitbating. Bij het beëindigen van de uitbating worden de registers bezorgd aan de Openbare Vlaamse Afvalstoffenmaatschappij.
```

### flemish-vlarem-ii-1995 p-b70820741ca5e660a7fa0f68 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART. 5.2.1.9. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-450bcef7eaa7ec2123293f4e (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a; excerpt; retrieve the complete passage with source.passages)

```text
[... 1446 characters before]
e activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kl
[... 4037 characters after]
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-f4cc19b34e925b0d99dc690f (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 4. Bij overtreding van de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit overeenkomstig dit artikel opgelegde bijzondere voorwaarden kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en de gemeentelijke milieuambtenaar voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-9779e79e83c4c2b503636ee1 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART. 5.2.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-eb67bfe8b0386b47b4a2c57d (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
§ 1. De exploitant van de inrichting verwittigt tenminste tien dagen voor de geplande aanvangsdatum van de uitbating van de inrichting met een aangetekend schrijven de toezichthoudende overheid. Nieuwe inrichtingen of installaties mogen niet in gebruik worden genomen vooraleer de toezichthoudende overheid de inrichting of installatie heeft geïnspecteerd en zich ervan heeft vergewist dat aan de opgelegde milieuvoorwaarden wordt voldaan. Indien de toezichthouder vaststelt dat de naleving van de milieuvoorwaarden onvoldoende verzekerd is, kan hij de aanvang van de uitbating doen uitstellen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (cited by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (context by lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-1995 p-7bcf00857e9a1063bbcad063 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§2. De verwarmingstoestellen zijn zodanig geplaatst dat zij de wand van de gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-072c896c429f8d036a3ac8fb (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
ART. 5.17.3.2.9. (vanaf 2015-06-01)
Elektriciteit - Rook- en vuurverbod<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-498a0d45f8cdc2a79495e7a4 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-vlarem-ii-1995 p-7c8a1330510a2c9e0910027b (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-vlarem-ii-1995 p-3ba247681fefea1e3131dfc6 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-a549bf0ea64387f708ba7094 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a)

```text
ART. 5.17.3.2.10. (vanaf 2015-06-01)
Toegang tot de opslagplaats
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-ad103d66-5e0a-4c98-8d81-5466b31836f5, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-ff407198d1e846efc2de940c (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-be47f80269f773bfc4a1e855 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met motorvoertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-vlarem-ii-1995 p-de5480707bfc272bbee08610 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-0ecb781c19230a199877200b (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
ART. 5.17.1.4. (vanaf 2019-10-01)
De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.
```

### flemish-vlarem-ii-1995 p-a9a175ff1f42b562d0801121 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
ART. 5.17.3.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-54ab530d62c66670cbc78c31 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4, lk-b117bccb-a455-4145-872c-986437101363, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0430c42e25bbbc970674961f (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d9dbc9608740057477985f80 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0c36348d48b94c72f16c5171 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a)

```text
Art. 5.17.3.2.10. Toegang tot de opslagplaats
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-451108f9d815184b196ddd2c (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
Art. 134. Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikel en die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-19cbd197da6c0bf9f6e54565 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-623f6f25ccaa102a3c81c374 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
Art. 136. In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-environment-amendment-decree-2016-03-18 p-1b810d86f53e69ecf72c6e68 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
Art. 2.8.2.4. Na iedere Vlaamse BBT-studie evalueert de afdeling, bevoegd voor milieuvergunningen, in overleg met de betrokken adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie, de noodzaak om aan de Vlaamse minister een ontwerp van besluit van de Vlaamse Regering tot het bepalen van de algemene of sectorale milieuvoorwaarden te bezorgen. In voorkomend geval, legt de Vlaamse minister het ontwerp van besluit tot het bepalen van de algemene of sectorale milieuvoorwaarden voor aan de Vlaamse Regering.
Na iedere Vlaamse BBT-studie stelt de Vlaamse minister richtlijnen op voor de betrokken overheden voor de aanbevelingen die via bijzondere milieuvoorwaarden kunnen worden opgelegd.".
```

### flemish-environment-amendment-decree-2016-03-18 p-e8b10f70df0296d769602bb3 (cited by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART 8. (vanaf 2016-09-05)
In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer "5.6.2.3.6" vervangen door het artikelnummer "5.6.1.3.6", de zinsnede "5.7.1.4, § 2" vervangen door de zinsnede "5.7.1.4, § 1" en wordt de zinsnede "5.17.4.1.16, §§ §§ 3, 4, 5, 6" vervangen door de zinsnede "5.17.4.1.16".
```

### flemish-environment-amendment-decree-2016-03-18 p-f4d872eaa6d532a0dfec9302 (context by lk-a44c9f56-23d1-49db-9c16-66afce5abe3a, lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART 9. (vanaf 2016-09-05)
In artikel 4.1.7.1 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden "gevaarlijke stoffen" vervangen door de woorden "gevaarlijke producten".
```

### flemish-vlarem-ii-1995 p-7356460efaa38dfecacfb772 (cited by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
ART. 5.17.3.2.8. (vanaf 2015-06-01)
Verwarming<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-604beb5bd6a2eb30557634d9 (cited by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§1. Alleen verwarming door middel van vloeistof, stoom of hermetische elektrische apparaten is toegelaten evenals verwarmingssystemen die gelijkwaardige veiligheidswaarborgen bieden.
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-25e8493e4e545b289fb12986 (context by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba, lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 5.17.3.2.7. (vanaf 2015-06-01)
Verlichting<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor de kunstmatige verlichting van de opslagplaatsen is alleen elektriciteit toegelaten.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dc7dc4a38dd269807eee1b6b (context by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
Art. 5.17.3.2.9. Elektriciteit - Rook- en vuurverbod
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a70bf7bb295783b070beed5c (cited by lk-a48faa09-00e7-4c58-b28f-9e5acad2b0ba)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-vlarem-ii-1995 p-8e012a4dc4b62d959ec8faaf (context by lk-a5f51886-3a23-4f97-8aa5-82601328c5f8)

```text
ART. 5.12.0.3. (vanaf 2022-12-12)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a8aa88a0e8ff31fe0c2c00a5 (context by lk-a5f51886-3a23-4f97-8aa5-82601328c5f8)

```text
- lood en zijn verbindingen uitgedrukt in Pb | 5,0 mg/Nm³
- chroom en zijn verbindingen uitgedrukt in Cr | 5,0 mg/Nm³
“;
3° in paragraaf 2bis, 1°, wordt de zin “In dat geval moeten:
a) de emissiegrenswaarden van bijlage 5.59.1 of de in bijlage 5.59.2 vermelde beoogde emissie voor nieuwe installaties onmiddellijk bereikt zijn;
b) de emissiegrenswaarden van bijlage 5.59.1 of de in bijlage 5.59.2 vermelde 1,5 x beoogde emissie voor bestaande installaties uiterlijk op 1.1.2003 bereikt zijn;
c) de emissiegrenswaarden van bijlage 5.59.1 of de in bijlage 5.59.2 vermelde beoogde emissie voor bestaande installaties uiterlijk op 31.10.2007 bereikt zijn.”
opgeheven;
4° paragraaf 3 en paragraaf 4 worden opgeheven.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b49bcdd51c049d2e1bf568d2 (cited by lk-a5f51886-3a23-4f97-8aa5-82601328c5f8)

```text
ART. 185. (vanaf )
In artikel 5.12.0.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, wordt paragraaf 2 vervangen door wat volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt. Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend in open lucht of in een daartoe bestemd brandvrij lokaal opgesteld; in dit lokaal mogen geen transformatoren die geen pcb's of pct's bevatten worden opgesteld, tenzij een brandweerstandbiedende scheiding tussen de verschillende transformatoren van tenminste een half uur (Rf½h) is voorzien; op de buitenwand van de toegangsdeur(en) tot voormeld lokaal en binnen dit lokaal zelf wordt met letters van ten minste 8 cm hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: PCB's-houdende transfo"; voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden; voormeld lokaal wordt verlucht via een verluchtingsrooster met een brandweerstand van ten minste één uur (Rf1h); in de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat deze aan het eerste lid gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;
3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren bij firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:
1° het bijvullen van transformatoren met pcb's is verboden;
2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-603bf7c9468929b50b3f8cd0 (context by lk-a5f51886-3a23-4f97-8aa5-82601328c5f8)

```text
ART. 186. (vanaf )
In artikel 5.12.0.3 van hetzelfde besluit wordt paragraaf 1 vervangen door wat volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“§1. De vast opgestelde batterijen, andere dan droge batterijen, zijn ondergebracht in een uitsluitend daarvoor bestemd lokaal of een uitsluitend daarvoor bestemde ruimte of kast. Het daarvoor bestemde lokaal is gebouwd uit onbrandbare materialen met een brandweerstand Rf van minstens een half uur, bepaald volgens de voorschriften van de norm NBN 713-020. De deuren tussen het lokaal en de rest van de gebouwen hebben dezelfde brandweerstand en zijn voorzien van een automatische sluiting.”.
```

### flemish-vlarem-ii-1995 p-1ba9f9e5ad6c1e3d257ebee9 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
§1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-50ca56debf9bff3ee6f6d3e6 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da)

```text
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cba20cf5cf78c6199a40f950 (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da)

```text
Art. 5.17.3.1.8. §1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cadb7acb5f5a4f97f3e6ad4 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de milieuvergunning kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de milieuvergunning is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9d68b68cc44c9fbc8b5a936e (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-20217c57889545f753ad4156 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-permit-government-decree-2015 p-614841ccf2147ee7a5e6c208 (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
In artikel 5.17.2.4, § 5, van hetzelfde besluit, vervangen bij besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008 en 7 juni 2013, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-507b1da4e4fc1d9e5c39fd1f (cited by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-0dcc826691a7cf1bbfb13c9e (context by lk-a6c3600f-ca32-4086-9b1f-b9c5dce113da, lk-b360cd21-ddfd-4c1a-894f-9d7b18e8e0e8)

```text
In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bd8e0cfdf9099161560e276b (context by lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-44f7b0b850bf80cba58b0d57 (cited by lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met voertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d16c2c194f8eba03e61ba76e (context by lk-a78fcaf9-ea7f-4e5d-9824-0bca1246ff41, lk-b117bccb-a455-4145-872c-986437101363)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-795791dc6947cbee9fcb35ee (context by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§3. Als de open opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-vlarem-ii-1995 p-061c1eacd77b1e4a7d9def53 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
ART. 5.17.3.2.6.. (vanaf 2015-06-01)
Bouw van de gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a9fd5c596781393e2a740047 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§1. De vloer van de opslagplaats bestaat uit een weerstandbiedend en ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is.
```

### flemish-vlarem-ii-1995 p-282c01a56213940ae6d09c5a (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen. De vloer van de opslagplaats mag over zijn hele oppervlakte evenmin lager gelegen zijn dan het belendende terrein en mag noch openingen, noch holten of geulen bevatten. Deze voorschriften gelden eveneens binnen de zone afgebakend door de scheidingsafstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-vlarem-ii-1995 p-72401a8366bf991af7c2b787 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§3. Als de gesloten opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-vlarem-ii-1995 p-4665d6b6ecf51740dfb890d0 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§4. De lokalen die als gesloten opslagplaatsen dienen, zijn volledig gebouwd uit onbrandbare materialen.
De wanden van de lokalen die dienst doen als gesloten opslagplaats beantwoorden aan de voorschriften van artikel 5.17.3.2.2.
De deuren draaien naar buiten open. Het gebruik van rollende panelen of rolluiken is nochtans toegelaten op voorwaarde dat ze onbrandbaar zijn en dat deze panelen, rolluiken, of de opslagplaats een of meer deuren bevatten die aan het hiervoor vermeld voorschrift voldoen.
De vensters hebben vaste ramen met gewapend glas.
De veiligheidsschermen, tussenschotten of muren rondom de stockeringszones, reiken ofwel tot aan de zoldering of hebben een minimale hoogte van drie meter en overstijgen de gasrecipiënten met ten minste een meter.
```

### flemish-vlarem-ii-1995 p-06a6caea1ef42406a007a563 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fc588e07d75a88289acec762 (context by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
Art. 5.17.3.2.6. Bouw van de gesloten opslagplaatsen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0f37bd1e13870cdc24c8480a (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§1. De vloer van de opslagplaats bestaat uit een weerstandbiedend en ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-e43294f618a699345ca576ff (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen. De vloer van de opslagplaats mag over zijn hele oppervlakte evenmin lager gelegen zijn dan het belendende terrein en mag noch openingen, noch holten of geulen bevatten. Deze voorschriften gelden eveneens binnen de zone afgebakend door de scheidingsafstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a37af61f8057a82bb75c3cac (context by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§3. Als de gesloten opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9e83430645bba77de4abed0d (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§4. De lokalen die als gesloten opslagplaatsen dienen, zijn volledig gebouwd uit onbrandbare materialen.
De wanden van de lokalen die dienst doen als gesloten opslagplaats beantwoorden aan de voorschriften van artikel 5.17.3.2.2.
De deuren draaien naar buiten open. Het gebruik van rollende panelen of rolluiken is nochtans toegelaten op voorwaarde dat ze onbrandbaar zijn en dat deze panelen, rolluiken, of de opslagplaats een of meer deuren bevatten die aan het hiervoor vermeld voorschrift voldoen.
De vensters hebben vaste ramen met gewapend glas.
De veiligheidsschermen, tussenschotten of muren rondom de stockeringszones, reiken ofwel tot aan de zoldering of hebben een minimale hoogte van drie meter en overstijgen de gasrecipiënten met ten minste een meter.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-16746fee9b8c03df6be0f867 (cited by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f29006906552aea97d8e05dc (context by lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4)

```text
Art. 5.17.3.2.7. Verlichting
Voor de kunstmatige verlichting van de opslagplaatsen is alleen elektriciteit toegelaten.
```

### flemish-vlarem-ii-1995 p-4acc2d03097c79794222a8fd (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§5. Met behoud van de toepassing van deze afdeling voldoen de opslagplaatsen voor benzine en de bijbehorende installaties aan subafdeling 5.17.4.4 en subafdeling 5.6.3.2.
```

### flemish-vlarem-ii-1995 p-0cbae62d7d4799dc5c4d23f5 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-2feab78aec65e01d76dafc70 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§1. De ontluchtingsleiding mondt uit in de open lucht op ten minste 3 meter hoogte boven het maaiveld en op minstens 3 m van elke opening in een lokaal en de grenzen van de percelen van derden.
De plaatsing van de monding van ontluchtingspijpen onder constructiegedeelten, zoals bijvoorbeeld dakoversteken, is verboden.
Alle nodige maatregelen worden getroffen om waterinfiltratie te vermijden via de ontluchtingsleiding.
```

### flemish-vlarem-ii-1995 p-3f4f13bac2b517e2a2012906 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen. Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders
```

### flemish-vlarem-ii-1995 p-7092cbc74343af72c257c494 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet.
```

### flemish-vlarem-ii-1995 p-57bd58de6c89a0dc0bd54b02 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.3.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-4f1d3b51e3592d302c7c675f (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§4. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht.
```

### flemish-vlarem-ii-1995 p-fee2f6996f72f27854259829 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.1.20. (vanaf 2015-06-01)
Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f16ca438af7bda20adcfe51a (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART. 5.17.4.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-188b0e9bbc75f28e172a96a6 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d01a909bb3d0d15b0cda6cb9 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1cb3c5d0cd053e7b65ec7c94 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
Art. 5.17.4.2.3. §1. De ontluchtingsleiding mondt uit in de open lucht op ten minste 3 meter hoogte boven het maaiveld en op minstens 3 m van elke opening in een lokaal en de grenzen van de percelen van derden.
De plaatsing van de monding van ontluchtingspijpen onder constructiegedeelten, zoals bijvoorbeeld dakoversteken, is verboden.
Alle nodige maatregelen worden getroffen om waterinfiltratie te vermijden via de ontluchtingsleiding.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ed648ba0f06d2aaade19a7d8 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§2. Paragraaf 1 is niet van toepassing op de ontluchtingsleidingen behorende bij opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die geen deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen. Voor deze opslagplaatsen wordt er voor gezorgd dat door de plaatsing en de hoogte waarop de ontluchtingsleidingen uitmonden de buurt niet overdreven gehinderd wordt, meer in het bijzonder ten gevolge van het vullen van de houders
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8750d8b2ec452525f926c259 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-08c00d79f6821aa0c938c84c (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
Art. 5.17.4.2.4. §1. De opslag in rechtstreeks in de grond ingegraven houders is alleen toegelaten in:
1° dubbelwandige metalen houders die vervaardigd zijn volgens bijlage 5.17.2;
2° houders uit gewapende thermo-hardende kunststoffen die vervaardigd zijn volgens bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders;
dit opslagsysteem wordt aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder; een kopie van het attest wordt door de exploitant bezorgd aan de afdeling, bevoegd voor milieuvergunningen.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d662304ef38718d482b98013 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART 39. (vanaf 2025-01-01)
In artikel 5.17.4.2.10, vierde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2021, worden de volgende wijzigingen aangebracht:
1° de woorden “de exploitant of op zijn verzoek” worden opgeheven;
2° de woorden “de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering” worden vervangen door de zinsnede “de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8da3ef28a6ed45f73dcf409a (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART 40. (vanaf 2025-01-01)
In artikel 5.17.4.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 5, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 5, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;
3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 6, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-ff341806cdbf251482f1705d (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART 41. (vanaf 2025-01-01)
In artikel 5.17.4.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° In paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° In paragraaf 2, 2°, worden de woorden “de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;
3° in paragraaf 3, eerste lid, word het woord “lekdetectie” vervangen door het woord “lekdetectieysteem”;
4° in paragraaf 3, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-fc99d498a50aa92321d7a38a (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
ART 42. (vanaf 2025-01-01)
Aan artikel 5.17.4.2.13, §3, derde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de volgende zin toegevoegd:
“De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.”.
```

### flemish-permit-government-decree-2015 p-543c2120b346b0b472040634 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
In artikel 5.17.4.2.8, § 2, 5° en § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-47fb471020fccadd1f14c93f (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
In artikel 5.17.4.2.11, § 1, tweede lid, § 2, eerste en tweede lid, en § 5, inleidende zin, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-1b9588f23a6923c819a8bd22 (cited by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
In artikel 5.17.4.2.12, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-892e00e5c9ae2092a53a56d5 (context by lk-ad103d66-5e0a-4c98-8d81-5466b31836f5)

```text
In artikel 5.17.4.3.1, § 1, eerste lid, en § 2, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarema-2012 p-3e2de0c4f4ada9c52ea3ef6d (context by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:
1° het gaat om afval van bouw-, sloop- of renovatiewerken dat voldoet aan de definitie van bouw- en sloopafval volgens artikel 1.2.1, §2, 11°/1 en waarbij aan een van de volgende voorwaarden is voldaan:
a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;
b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;
c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;
2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;
3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;
4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-a835f8c9af82e0e3fa81124b (cited by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§1. De opmaak van een sloopopvolgingsplan volgens de standaardprocedure en de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5, is verplicht bij:
1° sloop-, renovatie- of ontmantelingswerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m® voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m® voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft;
2° sloop-, renovatie- of ontmantelingswerken in het kader van infrastructuurwerken waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3 en onderhoudswerken aan infrastructuur waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3.
Het sloopopvolgingsplan wordt opgesteld door een deskundige zoals vermeld in paragraaf 5, vierde lid, in opdracht van de aanvrager van de omgevingsvergunning.
```

### flemish-vlarema-2012 p-7bffe2a427e8157e565a5fa8 (context by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§2. Het sloopopvolgingsplan omvat de identificatie van de werf met daaraan gekoppeld een overzicht van alle afvalstoffen die zullen vrijkomen.
Per afvalstof worden de volgende gegevens opgenomen:
1° de benaming;
2° de bijbehorende EURAL-code, vermeld in bijlage 2.1;
3° de vermoedelijke hoeveelheid, uitgedrukt in hoeveelheid of gewicht;
4° de plaats in het gebouw of infrastructuurwerk waar de afvalstof voorkomt, alsook de verschijningsvorm ervan;
5° de wijze waarop de afvalstof overeenkomstig artikel 4.3.2 tijdens de sloop-, renovatie, onderhouds- en ontmantelingswerken selectief zal worden ingezameld, opgeslagen en afgevoerd.
Het sloopopvolgingsplan wordt opgesteld op basis van een standaardprocedure die wordt vastgesteld door de minister, op voorstel van de OVAM.
De standaardprocedure bepaalt minstens:
1° ...;
2° de wijze van opmaak van een sloopopvolgingsplan door een deskundige;
3° de wijze van opmaak van het controleverslag door een deskundige.
De opdrachtgever voor de opmaak van het sloopopvolgingsplan bezorgt aan de sloopdeskundige de nodige informatie over het gebouw of infrastructuurwerk, geeft de sloopdeskundige toegang tot het gebouw of infrastructuurwerk en verleent de sloopdeskundige zijn medewerking zodat die het sloopopvolgingsplan kan opmaken conform de standaardprocedure.
```

### flemish-vlarema-2012 p-f05327b10511bba4ea2bff7b (cited by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§3. Het sloopopvolgingsplan maakt deel uit van het vergunningsaanvraagdossier. Het conform verklaarde sloopopvolgingsplan maakt deel uit van de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten.
Het conform verklaarde sloopopvolgingsplan maakt deel uit van de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten. In de aanbestedingsdocumenten, de prijsvraag en de contractuele documenten wordt opgenomen dat er om een verwerkingstoelating en het sloopattest te verkrijgen, gewerkt moet worden volgens de voorwaarden, vermeld in de conformiteitsverklaring door de sloopbeheerorganisatie van het sloopopvolgingsplan.
§3/1. De sloopbeheerorganisatie attesteert de gescheiden en correcte afvoer van het gemengd bouw- en sloopafval en van de selectief gescheiden fracties bouw- en sloopafval die vrijkomen bij sloop-, renovatie- of ontmantelingswerken aan de hand van de identificatieformulieren en afgiftebewijzen, vermeld in paragraaf 4.
De minister kan de attestering, zoals vermeld in het eerste lid, verder uitwerken in een standaardprocedure tracering.
```

### flemish-vlarema-2012 p-4d118c3cc1dd61af6247c608 (context by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§4. De uitvoerder van sloop-, ontmantelings- en renovatiewerken bezorgt voor de oplevering van de sloop- of ontmantelingswerken aan de sloopbeheersorganisatie kopieën van de afgiftebewijzen van:
1° de afgevoerde gevaarlijke afvalstoffen en asbestverdachte materialen;
2° de potentieel verontreinigde sloopmaterialen, waarvan de verontreinigingskarakteristieken in het sloopopvolgingsplan niet zijn bepaald en welke achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;
3° de puinfractie die door de puinbreker niet als puin met laagmilieurisicoprofiel is aanvaard.
De afgiftebewijzen en transportdocumenten van de overige afgevoerde afvalstoffen moeten op verzoek van de sloopbeheerorganisatie aan haar ter beschikking te worden gesteld.
Voor de oplevering van de sloop- of ontmantelingswerken bezorgt de uitvoerder van bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken een sloopattest als vermeld in artikel 4.3.5, §3, aan de houder van de omgevingsvergunning.
```

### flemish-vlarema-2012 p-6d4c26f09ff5cb027b787cfa (cited by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
§5. De sloopdeskundige voert de taken uit, vermeld in de standaardprocedure, vermeld in paragraaf 2.
De sloopdeskundige gebouwen kan de taken uitvoeren die zijn opgenomen in de uitgebreide procedure gebouwen en de verkorte procedure gebouwen, zoals bepaald in de standaardprocedure en de procedure infrastructuurwerken, en beschikt minstens over een persoonscertificaat asbestdeskundige inventarisatie als vermeld in artikel 5.4.10.
De sloopdeskundige infrastructuur kan de taken uitvoeren, vermeld in de procedure infrastructuurwerken, en beschikt minstens over een erkenning als bodemsaneringsdeskundige type I als vermeld in artikel 25/1 van het VLAREL, of over een persoonscertificaat asbestdeskundige inventarisatie als vermeld in artikel 5.4.10 van dit besluit.
De minister kan bijkomende voorwaarden vastleggen waaraan de sloopdeskundige moet voldoen die betrokken is bij de opmaak van een sloopopvolgingsplan en een controleverslag als vermeld in paragraaf 2, en bij de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5.
```

### flemish-vlarema-2012 p-9ffe088b0dabe9653ee292c5 (context by lk-1b318abc-476d-4c28-a902-0282c603ec68)

```text
De gemeente berekent het bedrag en de voorwaarden van de bijdrage in de kosten van het beheer van huishoudelijk afval te goeder trouw, en houdt rekening met de minima en maxima, opgenomen in bijlage 5.1.4.
De minima en maxima, vermeld in bijlage 5.1.4, worden jaarlijks op 1 januari aangepast op basis van de evolutie van de gezondheidsindex en wel als volgt: elk bedrag wordt vermenigvuldigd met een factor met in de teller de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan het jaar waarin het bedrag wordt gewijzigd, en met in de noemer de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan de vaststelling van het vigerende bedrag. De derde decimaal van het getal dat wordt berekend met de voormelde bewerking, wordt altijd naar boven afgerond. Vervolgens wordt het getal afgerond op twee decimalen na de komma.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1c767f880e483183be49cc0f (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9ce584ab38ebd8b05c81a6c (cited by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6e2ce7b76bd8a461dacf1ea1 (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995 p-777020df381d12ddd1a46b58 (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995 p-c34eb1405cad15a0390e5756 (cited by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995 p-bdebf8379e081b0523f4f113 (context by lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarema-art-4-3-2-2027-01-01 p-ff99c095caa90ca6ea0a3c90 (cited by lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b)

```text
§1. Tenminste de volgende bedrijfsafvalstoffen moeten gescheiden worden aangeboden door de afvalstoffenproducent en afzonderlijk worden gehouden bij de ophaling of inzameling:
1° klein gevaarlijk afval van vergelijkbare bedrijfsmatige oorsprong;
2° glasafval;
3° papier- en kartonafval;
4° gebruikte dierlijke en plantaardige oliën en vetten;
5° groenafval;
6° textielafval;
7° afgedankte elektrische en elektronische apparatuur;
8° afvalbanden;
9° inert puin, bestaande uit betonpuin, metselwerkpuin of mengpuin;
10° afvalolie;
11° gevaarlijke afvalstoffen;
12° asbestcementhoudende afvalstoffen en asbestverdachte materialen;
13° afgedankte apparatuur en recipiënten die ozonafbrekende stoffen of gefluoreerde broeikasgassen bevatten;
14° afvallandbouwfolies;
15° afgedankte batterijen en accu’s;
16° pmd-afval;
17° houtafval;
18° metaalafval;
19° afgedankte matrassen;
```

### flemish-vlarema-art-4-3-2-2027-01-01 p-8f488e816cd02e7ebaea103e (cited by lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b)

```text
20° recycleerbare harde kunststoffen;
21° geëxpandeerd polystyreen;
22° folies;
23° keukenafval en etensresten;
24° levensmiddelenafval, al dan niet verpakt;
25° niet-teerhoudend asfaltpuin;
26° funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden;
27° verontreinigde fracties bouw- en sloopafval die achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;
28° cellenbeton;
29° gipskartonplaten en gipsblokken;
30° glaswol;
31° rotswol;
32° bitumineus dakbedekkingsmateriaal of afdichtingsmateriaal;
Onder het woord geëxpandeerd polystyreen, vermeld in het eerste lid, 21°, wordt verstaan: zuiver piepschuim van verpakkingen met bolletjesstructuur.
Bouw- en sloopafval moet door de producent gescheiden van andere afvalstoffen worden aangeboden en gescheiden worden gehouden bij de ophaling of inzameling. Bouw- en sloopafval ontstaan door calamiteiten of dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd of afgevoerd moet worden zonder verdere bewerkingen, vormt hierop een uitzondering.
```

### flemish-vlarema-art-4-3-2-2027-01-01 p-7ba4de92bbc8481ebffeec65 (context by lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b)

```text
§2. De afvalstoffenproducent die bedrijfsrestafval heeft en die een beroep doet op een inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval is verplicht een contract af te sluiten waarin de afvalfracties, vermeld in de eerste paragraaf, en hun vooropgestelde inzamelwijze duidelijk vermeld worden.
De verplichting in het eerste lid geldt niet als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
```

### flemish-vlarema-art-4-3-2-2027-01-01 p-4b4f7ba364d27fa1d279f986 (context by lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b)

```text
§4. In afwijking van de eerste paragraaf mag de afvalstoffenproducent papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies samenvoegen in dezelfde recipiënt onder de volgende cumulatieve voorwaarden:
1° het zijn droge, niet-gevaarlijke afvalfracties, waarbij de samenvoeging van de fracties het achteraf uitsorteren en de recyclage van de afzonderlijke afvalfracties niet verhindert of laagwaardiger maakt dan dat het geval zou zijn als de inzameling volledig gescheiden gebeurt;
2° de recipiënt bevat geen andere afvalstoffen, geen bouw- en sloopafval en geen bedrijfsrestafval;
3° als er een beroep gedaan wordt op een inzamelaar, handelaar of makelaar van afvalstoffen, sluit de afvalstoffenproducent daarmee een contract, waarin de samengevoegde fracties worden gespecificeerd, en waarin wordt vermeld dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten;
4° de recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd.
```

### flemish-vlarema-art-4-3-2-2027-01-01 p-b60a9bede5f7acf8f8692bee (cited by lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b)

```text
§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:
1° het gaat om afval van bouw-, sloop- of renovatiewerken dat voldoet aan de definitie van bouw- en sloopafval volgens artikel 1.2.1, §2, 11°/1 en waarbij aan een van de volgende voorwaarden is voldaan:
a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;
b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;
c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;
2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;
3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;
4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16.
```

### flemish-vlarem-ii-1995 p-0e62faee8f472998d649e62a (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
§4. Paragraaf 3 is niet van toepassing op inrichtingen waar de totale netto inhoud van aerosolen gekenmerkt door gevarenpictogram GHS02 minder dan 3000 l bedraagt..Voor de overige inrichtingen kan van paragraaf 3 in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden afgeweken op basis van een risicoanalyse opgesteld door de exploitant en steunend op een advies van de brandweer.
```

### flemish-vlarem-ii-1995 p-745114409d2ecd4e1fb57ce3 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
ART. 5.29.0.7. (vanaf 2017-02-23)
Met betrekking tot het stralen met zand of andere produkten, als bedoeld in subrubriek 29.5.4 van de indelingslijst, dienen de volgende voorschriften in acht genomen:
1° de lokalen, cabines of toestellen waar straling met zand of een ander produkt gebeurt, moeten uitgerust zijn met een doelmatig systeem om het teweeggebrachte stof op te vangen; deze opvanging moet gebeuren zolang de verrichtingen duren en voortgezet worden na de beëindiging ervan zolang het nodig is om de stofwolk die werd gevormd zo volledig mogelijk te doen verdwijnen;
2° de in sub 1° bedoelde lokalen, cabines of toestellen mogen pas na de verdwijning van de wolk worden geopend;
3° de opgevangen door stof verontreinigde lucht dient, na de noodzakelijke zuivering in een doelmatige afgasbehandelingsinstallatie , in de omgevingslucht geloosd derwijze dat de van toepassing zijnde emissie- en immissievoorschriften zijn nageleefd;
4° het stralen met zand, of andere korrels, dat vrij kiezel (siliciumanhydride) bevat is verboden, behoudens wanneer:
a) bedoelde verrichtingen gebeuren in gesloten toestellen die van zulke aard zijn dat, terwijl zij aan de gang zijn, niemand erbinnen moet of mag zijn of komen en dat het teweeggebrachte stof er niet kan uit ontsnappen en zich in de omgevingslucht kan verspreiden;
b) bedoelde verrichtingen in open lucht gebeuren en het om aanmerkelijk grote oppervlakten of vaste constructies gaat als: gevels van gebouwen, scheepsrompen, kunstwerken, masten, enz.;
c) het zand of de korrels worden geprojecteerd op oppervlakten of voorwerpen om er een laag zulk materiaal aan te brengen en niet met het doel ze te reinigen, te decaperen, te schuren of mat te maken.
5° de bepalingen van 1° en 2° van dit artikel zijn niet van toepassing op het stralen van volumineuze constructies (scheepsrompen, boven- en onderbouw van schepen, kunstwerken, masten, e.d.), met staalkorrels, -grit en aanverwante producten als dat noodzakelijkerwijs in de openlucht dient uitgevoerd te worden. Hiervoor kunnen evenwel in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit specifieke maatregelen worden opgelegd.
```

### flemish-vlarem-ii-1995 p-759fe6654df888d87923f1b9 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
ART. 5.30.0.7. (vanaf 2017-02-23)
Bij hoogovenslakgranulatieprocessen met geleide emissie, inzonderheid volgens het IN-BA-procédé, zijn de algemene emissiegrenswaarden, vermeld in hoofdstuk 4.4, niet van toepassing.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen, met toepassing van de beste beschikbare technieken, voorwaarden inzake de emissies worden opgelegd op basis van de door dit reglement vastgestelde milieukwaliteitsnormen voor lucht.
```

### flemish-vlarem-ii-1995 p-a4c71208efb69baa6507bc67 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.4.1. | gieterijen met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) | 1 dm3 tot en met 1 m3 | 2 | | | | A
b) | meer dan 1 m3 | 1 | M | A | M2 | B
29.4.2. | metaalpoeders (inrichtingen voor het vervaardigen van) | 2 | | | | B
29.4.3. | inrichtingen voor het vervaardigen van metaaloxiden | 1 | M | A | M2 | B
29.5. | metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.1. | smederijen
1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | 1 | E,M,X | A | M1 | B,S
2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | 1 | E,M,X | A | M1 | B,S
29.5.2. | Smederijen, andere dan deze vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch of fysisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
29.5.3. | inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cd3534fa18b591974dfbb630 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.5. | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat: opmerking:
1° | a) | 10 liter tot en met 1000 liter, als de inrichting volledig in een industriegebied ligt | 3
| b) | 10 liter tot en met 300 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3
2° | a) | meer dan 1000 liter tot en met 5000 liter, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| b) | meer dan 300 liter tot en met 5000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | | | | A
3° | meer dan 5000 liter, voor een andere installatie dan de installatie, vermeld in punt 4 | 1 | M | B | M2 | B
4° | meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden) | 1 | M,X | B | M1 | B,S
29.5.6. | aanbrengen van deklagen van gesmolten metaal:
a) | met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur | 1 | M,X | B | M1 | B,S
b) | door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen enzovoort) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden:
1° | 10 l tot en met 300 l | 3
2° | meer dan 300 l tot en met 5000 l | 2 | | | | B
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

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

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-4b5e1c6d4727b069f4cd3e8d (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.3.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
29.3.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
29.3.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | A | M2 | B
29.3.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | A | M2 | B
29.4. | metaalgieterijen en metaalpoeders:
29.4.1. | gieterijen met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
29.4.1. | a) | 1 dm3 tot en met 1 m3 | | | | | | | | 2 | | | | A
29.4.1. | b) | meer dan 1 m3 | | | | | | | | 1 | M | A | M2 | B
29.4.2. | metaalpoeders (inrichtingen voor het vervaardigen van) | | | | | | | | | 2 | | | | B
29.4.3. | inrichtingen voor het vervaardigen van metaaloxiden | | | | | | | | | 1 | M | A | M2 | B
29.5. | metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.1. | smederijen
29.5.1. | 1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | | | | | | | | | 1 | E,M,X | A | M1 | B,S
29.5.1. | 2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | | | | | | | | | 1 | E,M,X | A | M1 | B,S
29.5.2. | Smederijen, andere dan deze vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch of fysisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
29.5.2. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.5.2. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.5.2. | 2° | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | T | N | | A
29.5.2. | 2° | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | T | | | A
29.5.3. | inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-3bde80c0e7226c93bd608509 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.5.3. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.5.3. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.5.3. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | T | | | A
29.5.3. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | T | | | A
29.5.3. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | T | B | M2 | B
29.5.3. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | T | B | M2 | B
29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
29.5.4. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.5.4. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.5.4. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | T | | | A
29.5.4. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | T | | | A
29.5.4. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | T | B | M2 | B
29.5.4. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | T | B | M2 | B
29.5.5. | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat: opmerking:
29.5.5. | 1° | a) | | 10 liter tot en met 1000 liter, als de inrichting volledig in een industriegebied ligt | | | | | | 3
29.5.5. | | b) | | 10 liter tot en met 300 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 3
29.5.5. | 2° | a) | | meer dan 1000 liter tot en met 5000 liter, als de inrichting volledig in een industriegebied ligt | | | | | | 2 | | | | A
29.5.5. | | b) | | meer dan 300 liter tot en met 5000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 2 | | | | A
29.5.5. | 3° | meer dan 5000 liter, voor een andere installatie dan de installatie, vermeld in punt 4 | | | | | | | | 1 | M | B | M2 | B
29.5.5. | 4° | meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden) | | | | | | | | 1 | M,X | B | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-8f04ebe11bd1d134fa6e7733 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.5.6. | aanbrengen van deklagen van gesmolten metaal:
29.5.6. | a) | met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur | | | | | | | | 1 | M,X | B | M1 | B,S
29.5.6. | b) | door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen enzovoort) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden:
29.5.6. | b) | 1° | | | 10 l tot en met 300 l | | | | | 3
29.5.6. | b) | 2° | | | meer dan 300 l tot en met 5000 l | | | | | 2 | | | | B
29.5.6. | b) | 3° | | | meer dan 5000 l | | | | | 1 | | | | B
29.5.6. | Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
29.5.7. | 1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
29.5.7. | 1° | a) | | | 1) | | | | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
29.5.7. | 1° | a) | | | 2) | | | | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
29.5.7. | 1° | b) | | | 1) | | | | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
29.5.7. | 1° | b) | | | 2) | | | | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
29.5.7. | 1° | c) | | | meer dan 5000 l | | | | | 1 | M | B | M2 | B
29.5.7. | 2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
29.5.7. | 2° | a) | | | 1) | | | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | | 3
29.5.7. | 2° | a) | | | 2) | | | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
29.5.7. | 2° | b) | | | 1) | | | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | N | | B
29.5.7. | 2° | b) | | | 2) | | | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | N | | B
29.5.7. | 2° | c) | | | meer dan 5000 l | | | | | 1 | T | B | M2 | B
```

### flemish-vlarem-ii-1995 p-0a44de536bb30d456572d8fd (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
1° | meer dan 20 ton tot en met 100 ton | 3
2° | meer dan 100 ton | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
1° | van 2 m3 tot en met 10 m3 | 3
2° | van meer dan 10 m3 tot en met 100 m3 | 2 | T | N
3° | van meer dan 100 m3 tot en met 500 m3 | 2 | | N
| 4° | van meer dan 500 m3 | 1 | | N
b) | in een woongebied met een landelijk karakter:
1° | van 5 m3 tot en met 100 m3 | 3
2° | van meer dan 100 m3 tot en met 1000 m3 | 2 | T | N
3° | van meer dan 1000 m3 | 1 | | N
c) | in een agrarisch gebied:
1° | van 10 m3 tot en met 5000 m3 | 3
2° | van meer dan 5000 m3 | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
a) | 2 ton tot en met 1000 ton mest | 2
b) | 1000 ton tot en met 25.000 ton mest | 1 | | | | B
c) | meer dan 25.000 ton mest | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-c8437b6694c06c1c54a7f209 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
28.4 | Opslagplaats van andere meststoffen
a) | in een gebied ander dan vermeld in b) en c):
| 1° van 2 m3 tot en met 10 m3 | 3
| 2° van meer dan 10 m3 tot en met 100 m3 | 2 | T | N
| 3° van meer dan 100 m3 | 1 | | N
b) | In een woongebied met een landelijk karakter
| 1° van 5 m3 tot en met 100 m3 | 3
| 2° van meer dan 100 m3 tot en met 1.000 m3 | 2 | T | N
| 3° van meer dan 1.000 m3 | 1 | | N
c) | In een agrarisch gebied of een industriegebied
| 1° van 10 m3 tot en met 5.000 m3 | 3
| 2° van meer dan 5.000 m3 | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
29.1.1. | niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
```

### flemish-vlarem-ii-1995 p-7eec2c4875e9011de0ce37b7 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
29.1.2. | inrichtingen voor de opslag of overslag van ertsen, met uitzondering van de inrichtingen, vermeld in rubriek 48, met een oppervlakte van:
1° | 1 tot en met 10 ha | 2 | T | | | A
2° | meer dan 10 ha | 1 | | B | M2 | A
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | Walserijen
1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | 1 | E,M,X | A | M1 | B,S
2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | 1 | M,X | A | M1 | B,S
3° | overige walserijen | 1 | M | A | M2 | B
29.2.2. | Staaldraadtrekkerijen | 1 | M | A | M2 | B
29.3. | non-ferrometalen: (inrichtingen voor de productie van non-ferrometalen: zie rubriek 20.2.4)
29.3.1. | walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | A
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | A | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | A | M2 | B
29.4. | metaalgieterijen en metaalpoeders:
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e1d0984ef03388aff71f3eed (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.1.1. | niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
29.1.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.1.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.1.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | A
29.1.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | A
29.1.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | B | M2 | B
29.1.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | B | M2 | B
29.1.2. | inrichtingen voor de opslag of overslag van ertsen, met uitzondering van de inrichtingen, vermeld in rubriek 48, met een oppervlakte van:
29.1.2. | 1° | 1 tot en met 10 ha | | | | | | | | 2 | T | | | A
29.1.2. | 2° | meer dan 10 ha | | | | | | | | 1 | | B | M2 | A
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | Walserijen
29.2.1. | 1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | | | | | | | | 1 | E,M,X | A | M1 | B,S
29.2.1. | 2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | | | | | | | | 1 | M,X | A | M1 | B,S
29.2.1. | 3° | overige walserijen | | | | | | | | 1 | M | A | M2 | B
29.2.2. | Staaldraadtrekkerijen | | | | | | | | | 1 | M | A | M2 | B
29.3. | non-ferrometalen: (inrichtingen voor de productie van non-ferrometalen: zie rubriek 20.2.4)
29.3.1. | walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
29.3.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
29.3.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f1b39c97975a43e053e65 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
| | c) | meer dan 200 kW | 1 | M | A | M2 | B
”;
120° in rubriek 23.4 wordt aan kolom 4 de letter “M” toegevoegd en in kolom 6 de code “M1”;
121° rubriek 25.1 wordt vervangen door wat volgt:
“
25.1. | leer- en witlooierijen
25.1.1. | het looien van huiden met een verwerkingscapaciteit van meer dan 12 ton eindproducten per dag | 1 | M,X | A | M1 | B,S
25.1.2. | overige leer- en witlooierijen | 1 | | B | M2 | B
”;
122° in rubriek 25.2, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
123° in rubriek 26.1, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
124° in rubriek 26.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
125° in rubriek 27.1 wordt in kolom 6 de letter “E” opgeheven;
126° in rubriek 28.1 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
127° in rubriek 28.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
128° in rubriek 28.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
129° in rubriek 29.1.1, 3° a) en b), wordt in kolom 6 de code “M2” toegevoegd;
130° in rubriek 29.1.2, 2° wordt aan kolom 6 de code “M2” toegevoegd;
131° rubriek 29.2 wordt vervangen door wat volgt:
“
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-87edeb74789e816681aa90c8 (cited by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | walserijen
| 1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | 1 | E,M,X | A | M1 | B,S
| 2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | 1 | M,X | A | M1 | B,S
| 3° | overige walserijen | 1 | M | A | M2 | B
29.2.2. | staaldraadtrekkerijen | 1 | M | A | M2 | B
”;
132° in rubriek 29.3.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
133° in rubriek 29.4.1, b), en rubriek 29.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
134° rubriek 29.5.1 wordt vervangen door wat volgt:
“
29.5.1. | smederijen:
| 1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | 1 | E,M,X | A | M1 | B,S
| 2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | 1 | E,M,X | A | M1 | B,S
”;
135° in rubriek 29.5.3, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
136° in rubriek 29.5.4, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
137° in rubriek 29.5.5, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
138° in rubriek 29.5.5, 4°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
139° in rubriek 29.5.6, a), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-d069db839116c173862a5a20 (context by lk-b4e693d7-776c-47ca-8ad7-83c9ce334b1b)

```text
140° in rubriek 29.5.7, 1°, c), en 2°, c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
141° in rubriek 29.5.8 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
142° rubriek 29.5.9 wordt opgeheven;
143° in rubriek 29.5.10, 2°, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
144° rubriek 30.2 wordt vervangen door wat volgt:
“
30.2. | de productie van:
| 1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
| | a) | 5 kW tot en met 10 kW | 3
| | b) | meer dan 10 kW tot en met 200 kW | 2 | | | | O
| | c) | meer dan 200 kW | 1 | | B | M2 | O
| 2° | cementklinkers:
| | a) | in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
| | b) | in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
| 3° | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
| 4° | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X | A | M1 | O,S
”;
145° in rubriek 30.4 wordt in kolom 6 de letter “E” vervangen door de code “M2”;
146° in rubriek 30.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
147° in rubriek 30.6, 3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

