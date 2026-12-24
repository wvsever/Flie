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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36

- inputSha256: `bb59b2e5830cfdc12acf72c8a84074577825d951d5931d73d716af283fa48e01`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (context), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (context), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (cited), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (context), flemish-vlarem-ii-1995/p-63760dffdb558c0babdaa1c1 (context), flemish-vlarem-ii-1995/p-ff4b6a4e009c3c82c3d3037f (cited), flemish-vlarem-ii-1995/p-be6e023e597e4fd96d7edcff (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 § 4 (version from 4 October 2014): without prejudice to the outdoor limits of §§ 1-3, a new class 1 or 2 installation, or a change of an existing class 1 or 2 installation, that shares a wall or floor with inhabited rooms limits its specific indoor noise, measured in those rooms with windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A); under art. 4.5.1.1 § 2 not during actual building, demolition or road works and unless the decree sets other provisions for a category of installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"| Richtwaarden in dB(A) voor binnenshuis\nGebied | overdag | ‘s avonds | ’s nachts\n1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25\n2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31\nwoongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"BIJLAGE 2.2.2. (vanaf )"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"(ing. BVR 19 januari 1999, art. 265, I: 1 mei 1999)]"}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a change of an existing class 1 or 2 installation, that shares a wall or floor with inhabited rooms.","evidenceIds":["e1","e2"]},"action":{"text":"Limits the specific indoor noise of the installation, measured in the inhabited rooms with windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A).","evidenceIds":["e3"]},"conditions":[{"text":"The installation shares a wall and/or floor with inhabited rooms; the rule applies in addition to the outdoor limits of §§ 1-3.","evidenceIds":["e2"]},{"text":"Measured in the inhabited rooms with windows and doors closed.","evidenceIds":["e3"]},{"text":"Art. 4.5.1.1 § 2 (version from 26 November 2022): section 4.5.3 applies unless the decree sets other provisions for certain categories of installations.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 4.5.1.1 § 2: section 4.5.3 does not apply during the actual building, demolition or road works (eigenlijke bouw-, sloop- of wegenwerken).","evidenceIds":["e5"]}],"quantities":[{"text":"Annex 2.2.2 indoor guide values minus 3 dB(A).","evidenceIds":["e3"]},{"text":"Annex 2.2.2 indoor guide values in dB(A) (day / evening / night): rural and holiday-residence areas 30/25/25; industrial, service and public-facility areas 36/31/31; residential and all other areas 33/28/28.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Section 4.5.3 is headed ‘Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2’.","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.5.3.1 in its version from 4 October 2014 and art. 4.5.1.1 in its version from 26 November 2022 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read. Annex 2.2.2 is cited in its version without a start date (inserted by the decree of 19 January 1999 from 1 May 1999).","The day, evening and night periods were not read for this record. The outdoor limit of §§ 1-3 and 5 is stated in lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02.","What counts as actual building, demolition or road works, and which categories of installations have other provisions elsewhere in the decree, was not researched; construction works on a site are not, as such, classified installations, and this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1e9b9015-0166-45d9-adf1-691ab5e839e0, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the indoor limit of § 4 with the chapter scope of art. 4.5.1.1 § 2. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e6","e7","e9","e10"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 4.5.1.1 and Art. 4.5.3.1. The quoted annex 2.2.2 has a heading without a date; the note under its table says that it was inserted with effect from 1 May 1999. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-058d4d43-7e59-4445-99c1-2c4932d54d24

- inputSha256: `0ee8707fae0f04c8a20b08802c52d6a6f7d95b61bec9bc53b338f0c05abd858a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12d5ea81176ccf5cd56f1719 (context), flemish-vlarem-ii-1995/p-baa7246814e9a438595fa3b9 (cited), flemish-vlarem-ii-1995/p-33c317f45e02e0d6680a9861 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (cited), flemish-vlarem-ii-1995/p-eaf762d50b8054626a1a598c (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-3c68745423407e82addf1f99 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-df2e302690badd3223af614f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f0ef69085b21415b8b08555a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c70776abac14429e019c3f23 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-eed427ed5e2544b3dfa33cc1 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cb7485f37cde7f4bcd2e88d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-218c7035ec8812b27da51f98 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-058d4d43-7e59-4445-99c1-2c4932d54d24","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.5 § 3, 1° (version from 1 June 2015), stores of flammable liquids (rubric 6.4, section 5.6.1): within the zoned places shown on the zoning plan drawn up under the General Regulation on Electrical Installations (AREI), smoking, making fire or storing combustible substances above or near the tanks, at the pumps, pipes, dispensers, filling points and the tanker unloading place is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baa7246814e9a438595fa3b9","versionStart":"2015-06-01","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a2fc2b0a87252a938eb9ad4","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.5. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-df2e302690badd3223af614f","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-eed427ed5e2544b3dfa33cc1","quote":"3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cb7485f37cde7f4bcd2e88d","quote":"104° “brandbare vloeistoffen”:\nvloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"}],"actor":{"text":"Anyone within the zoned places of a rubric 6.4 store (the ban is impersonal: 'het is verboden').","evidenceIds":["e1","e2"]},"action":{"text":"Do not smoke, make fire or store combustible substances above or near the tanks, at the pumps, pipes, dispensers, filling points and the tanker unloading place within the zoned places.","evidenceIds":["e1"]},"conditions":[{"text":"Only within the boundaries of the zoned places shown on the zoning plan determined under the AREI.","evidenceIds":["e1"]},{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1).","evidenceIds":["e2"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026). Liquid fuels labelled GHS02 are classified under rubric 17.3 instead and follow chapter 5.17.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Art. 5.6.1.1.1 § 2: short-term storage linked to transport (road, rail, water or air, including loading, unloading and transfer in ports, on quays or at railway yards) is not subject to VLAREM II, except stores there intended for regularly storing such liquids for a short time.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e3"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids had to meet the stricter rules from 1 June 2016 (art. 5.6.1.1.5 is not among the provisions deferred to 1 June 2018). Both dates have passed.","evidenceIds":["e10"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1.","evidenceIds":["e5","e6"]}],"limitations":["Force: Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.1 and art. 5.6.1.1.5 in the versions from 1 June 2015 as current, with no later or announced version; the Official Gazette texts of amending decrees were not read. Annex 1 is quoted in the version from 3 November 2026 (Codex article versions 1553163 and 1553166); art. 1.1.2 in the version from 12 December 2026 (version 1533300), which reads the same as the earlier versions for these definitions. The art. 1.1.2 heading names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition for rubric 6.4 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4.","Which rubric a stored fuel falls under depends on its label and flash point, which Flie does not know; whether a particular depot, yard or site store is classified is not concluded here. The federal Codex on well-being at work has its own rules on flammable-liquid stores (see lk-35414f01, lk-6dde8eeb, lk-f80c5fb1); how both apply together was not examined.","The zoning plan under the AREI (federal electrical-installations regulation) is not archived here; where the zones lie in a particular store is a question of fact. Whether the 'afstands- en verbodsregels' that arts. 5.6.1.3.17 § 2 and 5.6.1.3.18 § 1 disapply for existing above-ground tanks include this ban is not stated and stays unknown. The pictogram duty for this ban is stated in a separate successor (§ 4).","For Flie: an office note on a work order at a client's fuel store could mention the zoned-area ban; Flie must not block a worker.","LR5 improvement 2026-12-15: split from the compound record lk-1c56c10c-1a84-4bcf-b455-712f2840d74d after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 5.6.1.1.5 §§ 2 to 4; this record states only the smoking, fire and combustible-storage ban in the AREI zoned places (§ 3, 1°). The section scope and its transport exclusion (art. 5.6.1.1.1) and the art. 3.2.3.3 transition were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1c56c10c-1a84-4bcf-b455-712f2840d74d","evidenceIds":["e1"],"note":"Zoned-area part of the compound record. e1, e2, e3, e5, e6, e7, e8, e9 repeat the original's e5, e9, e8, e10, e11, e12, e13, e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e11","e12","e13","e14","e15","e16"],"note":"Art. 5.6.1.1.5 stands in the quoted version from 1 June 2015 (e3); the Flemish Government decree of 16 May 2014 inserted chapter 5.6 from that date (e11) and holds the quoted rule in the same wording (e12). From the same date it added the definition of flammable liquids (e13, e14) and rubric 6.4 (e15, e16), with the same substance as stated here. The later version starts of 3 November and 12 December 2026 belong only to the archived versions of the classification list and of art. 1.1.2. For existing storage with less strict running conditions the stricter rules applied from 1 June 2016 (art. 3.2.3.3, see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc

- inputSha256: `4f88d01f455c463aadc37ded6147e9631d6a9c88c7657a5b9b60da7daeaf6dd7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (cited), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-5df915fc184ba86a0deb1fac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cf602cafe812656eb5ce3a35 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc688c7f6579dc8c51b30155 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7dc5d8d52b58cae05b497935 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc","kind":"obligation","title":"VLAREM II art. 5.17.4.2.4, §§ 3 and 4 (stores of dangerous liquids, section 5.17.4, rubric 17, underground tanks buried directly in the ground; version from 1 January 2025): before a metal tank with an individual water capacity of 5,000 l or more, or of 10,000 l or more for group 2 dangerous liquids, and its pipes is placed inside a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present, an environmental expert in soil corrosion determines and categorises the corrosivity of the soil and backfill under annex 5.17.5 (not in extreme drought or frost), unless this was done in the last five years or cathodic protection is fitted without a study under the expert's supervision; 'corrosive' or 'highly corrosive' requires cathodic protection, 'moderately corrosive' allows corrosion monitoring with cathodic protection once a reading is more positive than -500 mV, and 'low corrosive' with adequate coating needs none; cathodic protection brings the tank, with metal pipes if needed, to -850 mV or more negative against Cu/CuSO4, at least -950 mV in anaerobic soil","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:\n1° binnen een waterwingebied of een beschermingszone type I of II, of\n2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als \"weinig corrosief\", \"matig corrosief\", \"corrosief\" of \"sterk corrosief\".\nDe bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b54b1d97a35ba5f336799e0","versionStart":"2025-01-01","quote":"§4. Kathodische bescherming:\n1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;\n2° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"matig corrosief\" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;\n3° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"weinig corrosief\" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b54b1d97a35ba5f336799e0","versionStart":"2025-01-01","quote":"De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-cf602cafe812656eb5ce3a35","quote":"§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:\n1° binnen een waterwingebied of een beschermingszone type I of II, of\n2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,\nwordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bc688c7f6579dc8c51b30155","quote":"§4. Kathodische bescherming:\n1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;\n2° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"matig corrosief\" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;\n3° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"weinig corrosief\" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk."}],"actor":{"text":"Operator of a store of dangerous liquids under section 5.17.4 (rubric 17) placing a metal tank directly in the ground, with an environmental expert in the discipline of soil corrosion.","evidenceIds":["e2","e7","e8"]},"action":{"text":"Has the corrosivity of the soil at the deepest point of the tank location, or of the backfill, determined and categorised as low corrosive, moderately corrosive, corrosive or highly corrosive before placement, and fits cathodic protection according to the result.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Metal tank with an individual water capacity of 5,000 l or more, or of 10,000 l or more for the storage of group 2 dangerous liquids, with its pipes, buried directly in the ground (art. 5.17.4.2.4 governs tanks buried directly in the ground).","evidenceIds":["e2","e7"]},{"text":"The tank is placed inside a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present.","evidenceIds":["e2"]},{"text":"Result 'corrosive' or 'highly corrosive': cathodic protection is fitted; 'moderately corrosive': cathodic protection may at first be omitted, corrosion is then monitored by permanent or periodic potential measurement and cathodic protection is fitted when a reading is more positive than -500 mV against a Cu/CuSO4 electrode; 'low corrosive' with an adequately coated tank: cathodic protection is not necessary.","evidenceIds":["e5"]},{"text":"The determination is not made in extreme drought or frost; the methods are those of annex 5.17.5.","evidenceIds":["e2","e3"]},{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids.","evidenceIds":["e8"]}],"exceptions":[{"text":"The study may be skipped if the corrosivity of the soil and backfill was determined in the last five years, or if cathodic protection is fitted without prior study; fitting it is then supervised by a soil-corrosion expert.","evidenceIds":["e4"]}],"timing":[{"text":"Before placement of the tank; article version from 1 January 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thresholds 5,000 l (10,000 l for group 2 liquids). Cathodic protection brings the whole tank surface, including metal pipes if needed, to -850 mV or more negative against a Cu/CuSO4 reference electrode, at least -950 mV in anaerobic soil; monitoring threshold -500 mV.","evidenceIds":["e2","e5","e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.17.4.1.1 (version from 1 June 2015) and 5.17.4.2.4 (version from 1 January 2025) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The groups of dangerous liquids are defined in art. 1.1.2 (not quoted here). Which regime applies to a given depot tank (rubric 17 here, or rubric 6.4 and chapter 5.6 for flammable liquids, see the parallel record split from the same original) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions. The transitional rules of arts. 5.17.4.2.11 and 5.17.4.2.12 are not claimed.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it. The methods of annex 5.17.5 were not read.","For an excavation contractor the study is ordered by the operator; Flie could at most record that a study or cathodic-protection report exists, never assess corrosivity.","LR5 improvement 2026-12-23: split from the compound record lk-93946c7d-d159-46d1-a9a9-631850f6efca, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined two articles of different sections with different scopes and thresholds and applied the § 4 cathodic-protection rules of one article to both; this record states art. 5.17.4.2.4, §§ 3 and 4 (rubric 17), quoting its own § 4. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93946c7d-d159-46d1-a9a9-631850f6efca","evidenceIds":["e1"],"note":"Atomic successor of the compound record on the soil-corrosivity study and cathodic protection for directly buried metal tanks."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Section 5.17.4 was replaced from 1 June 2015 by the Flemish Government decree of 16 May 2014 (e11), which holds the quoted §§ 3 and 4 in the same wording (e12, e13). The archived Codex version of Art. 5.17.4.2.4 starts on 1 January 2025 (e9); the only quotation from it that is newer is § 1 (e7), quoted here to show that the article is about tanks buried directly in the ground, as it was before. The transitional rules for existing tanks (arts. 5.17.4.2.11 and 5.17.4.2.12) are not claimed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b77502a-857e-4527-bca9-97f3298afdb3

- inputSha256: `cbc3d55ea300de72db6c71a2588b9dda86868597acd3c797ed634aa16505a1d8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context), flemish-vlarem-ii-1995/p-7b68ed1ec3ef91166413cf7a (cited), flemish-vlarem-ii-1995/p-d1b1b35c1aab2303c9696856 (cited), flemish-vlarem-ii-1995/p-b3784556879cdd56a2093b1d (cited), flemish-vlarem-ii-1995/p-3c832ac7891231cca154d487 (context), flemish-vlarem-ii-1995/p-b89317f59c41315858f20f74 (cited), flemish-vlarem-ii-1995/p-714f2221e0e89fdcf5244271 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (context), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0b77502a-857e-4527-bca9-97f3298afdb3","kind":"obligation","title":"VLAREM II art. 5.17.4.2.5 §§ 3, 5-7 and 9 (version from 1 January 2025; section 5.17.4, rubric 17 storage of dangerous liquids, underground tanks placed in a pit): the pit is built according to annex 5.17.6 or an equivalent code of good practice accepted by an expert, its walls do not touch party walls, it serves no other purpose and only the pipes of its tanks pass through it, a free space of at least 50 cm surrounds a tank of more than 2,000 l, a pit for group 1 dangerous liquids is filled unless the permit says otherwise (at least 30 cm between tank and wall), and a prefabricated concrete cylinder with a single-walled metal tank is allowed only for group 2 liquids for heating buildings up to 5,300 l built to an accepted prototype; the construction and installation rules do not apply to existing tanks (art. 5.17.4.2.11) or to tanks first classified on 1 June 2015 (art. 5.17.4.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7b68ed1ec3ef91166413cf7a","versionStart":"2025-01-01","quote":"§5. Het is verboden aan de groeve een andere bestemming te geven dan die voor de opslagruimte van de houders. Alleen de leidingen vereist voor de exploitatie van de erin geplaatste houders mogen doorheen de groeve worden gevoerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1b1b35c1aab2303c9696856","versionStart":"2025-01-01","quote":"§6. Wanneer de houder een inhoud heeft die groter is dan 2000 l, is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3784556879cdd56a2093b1d","versionStart":"2025-01-01","quote":"§7. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de opvulling van de groeve verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1.\nAls de groeve wordt opgevuld, is er tussen de houder en de wand van de groeve een minimale afstand van 30 cm en wordt er rekening gehouden met bijlage 5.17.6 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b89317f59c41315858f20f74","versionStart":"2025-01-01","quote":"§9. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a storage of dangerous liquids classified under rubric 17 in an underground tank placed in a pit (groeve) (section 5.17.4).","evidenceIds":["e7","e2"]},"action":{"text":"Builds the pit according to annex 5.17.6 without its walls touching party walls, uses it only to house the tanks and lets only the pipes needed to operate those tanks pass through it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A tank with a capacity above 2,000 l has a free space of at least 50 cm around it so it can be inspected.","evidenceIds":["e4"]},{"text":"For group 1 dangerous liquids the pit is filled unless the environmental permit says otherwise; a filled pit keeps at least 30 cm between tank and pit wall and takes annex 5.17.6 into account.","evidenceIds":["e5"]},{"text":"A prefabricated construction of a concrete cylindrical tank containing a single-walled metal tank is allowed only for group 2 dangerous liquids intended for heating buildings, up to 5,300 l water capacity, if both parts are built to a prototype accepted by an environmental expert for gas or dangerous-substance tanks or a competent expert.","evidenceIds":["e6"]}],"exceptions":[{"text":"Instead of following annex 5.17.6, the pit may be built according to any other equivalent code of good practice accepted by an environmental expert recognised in the discipline of containers for gases or hazardous substances or by a competent expert (annex 5.17.6, point 7).","evidenceIds":["e19"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the regulation (art. 5.17.4.1.2 § 2).","evidenceIds":["e8"]},{"text":"The distance and ban rules and the provisions of the section on the construction and installation of the tanks, their pipes and filling point do not apply to existing tanks: for groups 1 and 2, tanks permitted on 1 January 1993 (or with a renewal application then pending), in use on 1 September 1991 without classification under the General Regulation for Labour Protection, or notified before 1 July 1993, and gas oil or heating oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995; for group 3, tanks permitted on 1 May 1999 (or with a renewal application then pending) (art. 5.17.4.2.11 §§ 1-3). A replacement tank meets all rules of the decree except the separation distances (§ 7).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Underground tanks of dangerous substances not classified before 1 June 2015 and classified from that date in rubric 17.2 or 17.3 are exempt from the distance and ban rules, the separation distances and the provisions on the construction and installation of the tanks, pipes, filling point and filling place (art. 5.17.4.2.12 § 1); a replacement tank meets all rules of the chapter except the distance and ban rules and the separation distances (§ 4).","evidenceIds":["e17","e18"]}],"timing":[{"text":"Article versions from 1 January 2025 (arts. 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12).","evidenceIds":["e1","e15","e17"]}],"quantities":[{"text":"Free space at least 50 cm for tanks above 2,000 l; at least 30 cm between tank and wall in a filled pit; prefab heating-fuel construction at most 5,300 l.","evidenceIds":["e4","e5","e6"]}],"limitations":["Split from lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2 (LR5 improvement 2026-12-15), which joined this article with art. 5.6.1.2.5 (rubric 6.4 flammable liquids); the regimes have different scope articles, existing-tank definitions and wording (pit filling only here; prefab for group 2 here and for 'brandbare vloeistoffen' there), and are now separate records. Sibling successor: lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.5, 5.17.4.2.11 and 5.17.4.2.12 are shown in the version 'vanaf 2025-01-01', and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists them from that date; force rests on that consolidation, and the Official Gazette amending decree was not read.","The liquid groups 1-3 are defined in art. 1.1.2 (not quoted); which regime applies to a depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the environmental permit may set other or additional conditions.","Annex 5.17.6 itself (materials, stability, water- and liquid-tightness, filling) is proposed in lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7; only its point 7 is quoted here. Art. 5.17.4.2.5 §§ 1, 2, 4 and 8 (manufacture and identification plate, permanent leak detection, facilities at the lowest point of the pit, measures against motor vehicles and loads over the pit) were read and are not claimed here. Art. 5.17.4.2.11 §§ 4-6 and art. 5.17.4.2.12 §§ 2-3 and 5-6 were read and are not claimed.","LR5 improvement 2026-12-15: the existing-tank exception (art. 5.17.4.2.11 §§ 1-3 and 7), the exemption for tanks first classified on 1 June 2015 (art. 5.17.4.2.12 §§ 1 and 4), the scope article 5.17.4.1.1, the transport exclusion of art. 5.17.4.1.2 § 2 and the equivalent-code option of annex 5.17.6, point 7, were added, which the original lacked.","For Flie: a store or asset record could show these pit rules as an office reminder; Flie does not classify a tank or decide that it is existing or compliant.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Successor for art. 5.17.4.2.5 (rubric 17) of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e20","e21","e22","e23","e24","e26"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.2.5, Art. 5.17.4.2.11, Art. 5.17.4.2.12, Art. 5.17.4.1.1, Art. 5.17.4.1.2 and annex 5.17.6 (from 23 February 2017). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a

- inputSha256: `ed1b418c8961f15caa933b143b767f6313b59dae7e1ff1f39f06c50130ae029e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-d1c3a53cf2b33ec7312251a9 (context), flemish-vlarem-ii-1995/p-8a03fb132ad38e2ea968c673 (cited), flemish-vlarem-ii-1995/p-8fe9356377841d6e67e8801d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7f5dfb4cd7fb938b57659c84 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c54e96cf32491adcda029766 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-1f4fb42ab9b95b5adc1cca90 (context), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (context), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (cited), flemish-vlarem-ii-1995/p-a0607c44cfb492fa8d2966c4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-61d820967dd0edbe4959f799 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a47ca30f97fa288a2a5867a6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f219cb895a697ce6b8ba942a (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a","kind":"obligation","title":"VLAREM II art. 5.17.3.2.3 § 3 (version from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): empty containers are stored within their own storage zone at a place reserved for them and clearly marked as such","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a03fb132ad38e2ea968c673","versionStart":"2015-06-01","quote":"§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven."},{"id":"e4","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-c54e96cf32491adcda029766","quote":"§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b5d8db85054efe8ad7c1ca11","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.3. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous gases in portable containers classified under rubric 17.1.2.1 (the paragraph is worded passively).","evidenceIds":["e1","e3"]},"action":{"text":"Keeps empty containers within their respective storage zone, at a place reserved for them and clearly marked as such.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.3 § 3 rule on the reserved place for empty containers. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","Reading: 'within their respective storage zones' presupposes the zones of art. 5.17.3.2.3 § 1 (lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3); how the rule applies to a store holding one group only, where § 1 requires no division, is not stated in the text.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.3 § 3 (reserved, marked place for empty containers)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2","e6","e4","e5","e7","e8","e9"],"note":"Art. 5.17.3.2.3 stands in the quoted version from 1 June 2015 (e6); the Flemish Government decree of 16 May 2014 replaced section 5.17.3 from that date (e4) and holds the quoted rule in the same wording (e5). It also replaced rubric 17 from that date (e7), with rubric 17.1.2.1 in the same scope and slightly other words (e8). The later start of 3 November 2026 belongs only to the archived version of the classification list (e2). Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e9) required the stricter rules only from 1 June 2016; art. 5.17.3.2.3 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established. This answers the question on transitional rules that the limitations leave open."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3

- inputSha256: `316839489a1a386aa4ee14a3742f3111685fbbba23fc245266dc489e046e420c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (cited), flemish-vlarem-ii-1995/p-a0607c44cfb492fa8d2966c4 (cited), flemish-vlarem-ii-1995/p-d1c3a53cf2b33ec7312251a9 (cited), flemish-vlarem-ii-1995/p-8a03fb132ad38e2ea968c673 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6b0e1028f48acd7acb65d3f0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-4327bac8b0c84a51fad0b2a0 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7f5dfb4cd7fb938b57659c84 (context), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-61d820967dd0edbe4959f799 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a47ca30f97fa288a2a5867a6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f219cb895a697ce6b8ba942a (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3","kind":"obligation","title":"VLAREM II art. 5.17.3.2.3 §§ 1-2 (version from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): where gases of different groups (GHS02, GHS06, GHS03, other) are stored, the store is divided into storage zones each holding gases of one group only, with at least the separation distances of art. 5.17.3.2.4 between the zones; gases of different groups may share a zone where that minimum distance between those groups is zero metres","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0607c44cfb492fa8d2966c4","versionStart":"2015-06-01","quote":"§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0607c44cfb492fa8d2966c4","versionStart":"2015-06-01","quote":"Tussen deze verschillende stockeringszones bestaan minimum de afstanden, vermeld in artikel 5.17.3.2.4."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1c3a53cf2b33ec7312251a9","versionStart":"2015-06-01","quote":"§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde stockeringszone worden gestockeerd op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.2.4, tussen deze groepen nul meter bedraagt."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;\n2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;\n3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;\n4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3."},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-4327bac8b0c84a51fad0b2a0","quote":"§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b5d8db85054efe8ad7c1ca11","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.3. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"14° rubriek 17 wordt vanaf 1 juni 2015 vervangen door wat volgt:"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a47ca30f97fa288a2a5867a6","quote":"17.1.2.1. | Opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van deze vermeld in rubriek 48., met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous gases in portable containers classified under rubric 17.1.2.1 (the article is worded passively).","evidenceIds":["e1","e3"]},"action":{"text":"Divides the store into storage zones, each holding gases of one group only, with at least the art. 5.17.3.2.4 distances between the zones.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]},{"text":"Applies only where gases classified in different groups are stored in the installation; the groups are 1 (GHS02), 2 (GHS06), 3 (GHS03) and 4 (other gases).","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"Gases of different groups may be stored in the same zone where the minimum distance of art. 5.17.3.2.4 between those groups is zero metres.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.3 §§ 1-2 duty to divide a mixed store into zones per gas group. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","The distances between zones are in lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae (art. 5.17.3.2.4 with table B of annex 5.17.1). Which table B cells are zero is stated there, not here.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.3 §§ 1-2 (zones per gas group and the zero-distance derogation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2","e9","e7","e8","e10","e11","e12"],"note":"Art. 5.17.3.2.3 stands in the quoted version from 1 June 2015 (e9); the Flemish Government decree of 16 May 2014 replaced section 5.17.3 from that date (e7) and holds the quoted rule in the same wording (e8). It also replaced rubric 17 from that date (e10), with rubric 17.1.2.1 in the same scope and slightly other words (e11). The later start of 3 November 2026 belongs only to the archived version of the classification list (e2). Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e12) required the stricter rules only from 1 June 2016; art. 5.17.3.2.3 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established. This answers the question on transitional rules that the limitations leave open."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3

- inputSha256: `52abb584d4a8754da60311fbe6563961534f547a659dcf6a154eb6422e9807bd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-753a0f5c3cc660c4dd19e5b3 (cited), flemish-vlarem-ii-1995/p-ba93d4597bab6d768083e3e6 (cited), flemish-vlarem-ii-1995/p-71b1f284221cf267c07fe95b (context), flemish-vlarem-ii-1995/p-2891c03bb3f592263ca93097 (cited), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-8fedee67080b277e8e2714c6 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.14 § 2 (version from 1 June 2015), stores of dangerous gases in fixed tanks (rubric 17.1.2.2) holding group 1 or group 2 gases: sewer pits or connections to the sewers are forbidden in the zone of § 1, unless they are fitted with an air trap whose operation is ensured in all circumstances","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba93d4597bab6d768083e3e6","versionStart":"2015-06-01","quote":"§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753a0f5c3cc660c4dd19e5b3","versionStart":"2015-06-01","quote":"§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2891c03bb3f592263ca93097","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.14. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store classified under rubric 17.1.2.2 holding group 1 or group 2 gases (the ban is worded impersonally).","evidenceIds":["e1","e4"]},"action":{"text":"Has no sewer pits or sewer connections in the zone, unless they are fitted with an air trap that works in all circumstances.","evidenceIds":["e4"]},"conditions":[{"text":"The store of dangerous gases in fixed tanks is classified under rubric 17.1.2.2; the subsection applies without prejudice to the royal decree of 21 October 1968 on liquefied commercial propane and butane stores. Stores existing on 1 May 1999 are outside the subsection except as art. 5.17.3.3.17 provides, and that article keeps arts. 5.17.3.3.13 to 5.17.3.3.15 applicable to them.","evidenceIds":["e1","e2","e3"]},{"text":"The zone is that of § 1: around stores of gases of group 1 or 2, bounded by the distances of art. 5.17.3.3.3.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Sewer pits or connections fitted with an air trap whose operation is ensured in all circumstances are allowed.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-9db3e2db-4232-487c-a2da-6b2cab3605d1, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.3.14 § 2 ban on sewer pits in the zone. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.3.13 to 5.17.3.3.15 in their versions from 1 June 2015, art. 5.17.3.3.1 in its version from 4 October 2014 and art. 5.17.3.3.17 in its version from 23 February 2017 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record.","Scope: subsection 5.17.3.3 applies to stores of dangerous gases in fixed tanks classified under rubric 17.1.2.2 (art. 5.17.3.3.1 § 1); the rubric (annex 1, p-eebc543041c06a7aaa448dce) excludes stores of pressure vessels that are part of compressors and buffer vessels, and its classes were not restated here. The subsection does not apply to stores existing on 1 May 1999 except as art. 5.17.3.3.17 provides (§ 2); art. 5.17.3.3.17 names arts. 5.17.3.3.13, 5.17.3.3.14 and 5.17.3.3.15 among the provisions such existing stores must meet, so the existing-store rule is not an exemption from them. The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The environmental permit may set other or additional conditions.","The zone is bounded by the distances of art. 5.17.3.3.3, which sets distances only for gases other than liquefied commercial propane and butane in fixed unrefrigerated tanks (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002); for LPG, art. 5.17.3.3.10 § 1, 1° points to art. 3 of the royal decree of 21 October 1968 (lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081), whose force in Flanders is disputed (Justel records its repeal for the Flemish Community from 1 January 1993; Council of State judgment no. 52.260 of 16 March 1995 annulled the repealing VLAREM II decree of 7 January 1992, and its publication is not shown). Reading A: the 1968 decree and its zone apply; reading B: they do not, or not fully. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the size of the zone for LPG is unknown here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","Relevance: groundworks or sewer connections near a fixed gas tank; the size of the zone for LPG is unknown here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9db3e2db-4232-487c-a2da-6b2cab3605d1","evidenceIds":["e4"],"note":"Atomic successor: art. 5.17.3.3.14 § 2 (sewer pits and connections in the zone)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e6","e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.3.3.17, Art. 5.17.3.3.1, Art. 5.17.3.3.14. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e9) required the stricter rules only from 1 June 2016, and from 1 June 2018 for the distances of art. 5.17.3.3.3 that bound the zone; art. 5.17.3.3.14 itself is not among the provisions deferred to 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5

- inputSha256: `dd634fee2248a973e5e1493f6ea8e49813861d0e15096a2b3bfdc4f93b8b624d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4ac059135bd19e5b76dfd2f8 (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (cited), flemish-vlarem-ii-1995/p-5ffa5b5d16b5b38545c5541f (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5","kind":"obligation","title":"Stores of dangerous solids and liquids, staff information (VLAREM II art. 5.17.4.1.11): persons employed in the installation know the nature and hazards of the stored dangerous products and the measures to take in case of irregularities; the operator must be able to show that it gave the necessary, current instructions; the operator evaluates these instructions at least once a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c05e27222905a508a4cacee","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.11. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c05e27222905a508a4cacee","versionStart":"2015-06-01","quote":"De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c05e27222905a508a4cacee","versionStart":"2015-06-01","quote":"De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c05e27222905a508a4cacee","versionStart":"2015-06-01","quote":"Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c05e27222905a508a4cacee","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.11. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids (section 5.17.4).","evidenceIds":["e3"]},"action":{"text":"Ensures that persons employed in the installation know the nature and hazards of the stored products and what to do in case of irregularities, and can show that it gave the necessary and current instructions.","evidenceIds":["e2","e3"]},"timing":[{"text":"The operator evaluates the instructions at least once a year.","evidenceIds":["e4"]},{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"At least one evaluation a year.","evidenceIds":["e4"]}],"limitations":["Research package rq-96ec6cf8900651f4fed0b67f95dd046e (flemish-vlarem-ii-1995). Assigned passages p-1c05e27222905a508a4cacee.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.1.11 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Parallel rule for rubric 6.4 liquid fuels: P1-077 proposition on art. 5.6.1.1.8 (lk-fd695579-0189-4666-8376-8c2a5619dc12); not a duplicate, as the scope differs.","The article does not say how the operator shows that instructions were given (no form, signature or register is prescribed in the passage); 'persons employed in the installation' is not defined here and may or may not include workers who only fetch fuel or materials from a depot store.","For Flie: this is one of the few VLAREM duties that matches an existing Flie pattern: an office-side record per depot store of the instruction given, who received it and when, with a yearly evaluation reminder. Kept off worker screens by default; it records what the office enters and does not claim compliance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.11. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e6) required the stricter rules only from 1 June 2016; art. 5.17.4.1.11 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-229cb81a-a65f-4372-96df-fa4500d5d286

- inputSha256: `55d938e3dbaa349084cbc7339fa8e9d6531837785e24f6d8df3d05b81fb60396`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (cited), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-498a0d45f8cdc2a79495e7a4 (context), flemish-vlarem-ii-1995/p-7c8a1330510a2c9e0910027b (cited), flemish-vlarem-ii-1995/p-3ba247681fefea1e3131dfc6 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-7bcf00857e9a1063bbcad063 (context), flemish-vlarem-ii-1995/p-072c896c429f8d036a3ac8fb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bd8e0cfdf9099161560e276b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-41115bdcce1ec5d14a90605f (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-52c1f0d87a850dffd41d6220 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-4c4816cc0537a910d400a534 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-229cb81a-a65f-4372-96df-fa4500d5d286","kind":"prohibition","title":"VLAREM II art. 5.17.3.1.2 § 3, 1° (rubric 17.1.2; rooms or places where GHS02 group 1 gases are produced, stored or handled): making fire and using apparatus with open fire or that can produce sparks is prohibited, except for maintenance and construction purposes when the precautions set by the operator or its appointee are taken; while such gases are actually present, the flammable gas content in the work zone stays below one fifth of the lower flammability limit and is checked continuously during the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ab530d62c66670cbc78c31","versionStart":"2019-10-01","quote":"In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c8a1330510a2c9e0910027b","versionStart":"2015-06-01","quote":"In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-44f7b0b850bf80cba58b0d57","quote":"1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-52c1f0d87a850dffd41d6220","versionStart":"2019-10-01","quote":"In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee, for the rooms or places where GHS02 group 1 gases are produced, stored or handled. VLAREM II conditions bind the operator; workers, drivers and contractors are concerned only as persons whose conduct the operator must control.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure that no fire is made and no apparatus with open fire or that can produce sparks is used in those rooms or places.","evidenceIds":["e3"]},"conditions":[{"text":"During maintenance or construction work under the exception, while GHS02 group 1 gases are actually present, the flammable gas content in the work zone stays below one fifth of the lowest flammability limit and is checked continuously during the works.","evidenceIds":["e3"]},{"text":"For stores of group 1 gases in portable receptacles (subsection 5.17.3.2), art. 5.17.3.2.9 § 2 separately prohibits smoking, making fire and using apparatus with unprotected fire or flame (and stacking listed flammable or combustible substances) in open and closed stores and in the zones bounded by the separation distances or screens, as long as receptacles are in the store; that provision has no maintenance or construction exception. Reading: the § 3, 1° exception does not lift that stricter ban while receptacles are present.","evidenceIds":["e4"]}],"exceptions":[{"text":"Allowed for maintenance and construction purposes if the precautions set by the operator or its appointee are taken.","evidenceIds":["e3"]}],"timing":[{"text":"Continuous control of the flammable gas content during the execution of the works.","evidenceIds":["e3"]}],"quantities":[{"text":"Flammable gas content in the work zone below one fifth of the lowest flammability limit.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","The passage leaves the precautions to the operator; it does not name a hot-work permit, although art. 5.16.4.4.8 § 1bis (read as context) refers to one for LPG stations. Art. 5.17.3.2.9 is stated in lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564.","Art. 5.17.3.1.2 § 3, 3° (chimneys and exhaust ducts for extracted vapours and fumes of non-combustible materials), § 1 (measures against dangerous electrostatic charges) and § 2 (heating only by appliances whose placement and operation prevent fire and explosion risk, not overheating stored gas receptacles) are not stated in this or any other record found.","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the § 3, 1° ban on fire and spark-producing apparatus with its maintenance/construction exception and gas-content control, and the cumulative art. 5.17.3.2.9 § 2 ban for portable-receptacle stores. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 3, 1° (fire and spark ban, maintenance/construction exception, gas-content control)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"],"note":"Section 5.17.3 was replaced from 1 June 2015 by the Flemish Government decree of 16 May 2014 (e8), which holds the quoted rule in the same wording (e9). The archived Codex version of Art. 5.17.3.1.2 starts on 1 October 2019 (e5), but that amendment only replaced one word in § 3, 4° (e10), which this record does not state. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e11) required the stricter rules only from 1 June 2016; art. 5.17.3.1.2 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-234cf32d-6df9-4ffc-9756-0b7076994f6b

- inputSha256: `17f958240172b488827c7c995566bf8c2556bae7aaab30e1b8918f1f1e9dbf87`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-ff2e23733695354c79573c96 (context), flemish-vlarem-ii-1995/p-f917756f147a7a12c03d2d71 (cited), flemish-vlarem-ii-1995/p-fee2f6996f72f27854259829 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-234cf32d-6df9-4ffc-9756-0b7076994f6b","kind":"obligation","title":"VLAREM II art. 5.17.4.1.19 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): for the construction evidence, inspections and tests prescribed by the section, the operator holds certificates clearly stating the codes of good practice used, the checks performed and the relevant findings, and keeps them always available to the inspector; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f917756f147a7a12c03d2d71","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.19. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f917756f147a7a12c03d2d71","versionStart":"2015-06-01","quote":"De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f917756f147a7a12c03d2d71","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.19. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4).","evidenceIds":["e1","e5"]},"action":{"text":"Holds certificates on the construction evidence, inspections and tests prescribed by section 5.17.4, clearly stating the codes of good practice used, the checks performed and the relevant findings, and keeps them always available to the inspector.","evidenceIds":["e5"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015; the certificates are kept available at all times.","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-deb5acad-1ee4-4256-906a-17370f0b9c32; passages: p-f917756f147a7a12c03d2d71 (art. 5.17.4.1.19), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.14, 5.17.4.1.19 and 5.17.4.1.20 (from 1 June 2015) and annex 5.17.2 (from 1 January 2025) as current, with no later or future version; the Official Gazette amending decrees were not read.","Which construction evidence, inspections and tests the section prescribes for a given tank depends on other articles of section 5.17.4 and annex 5.17.2, not restated here; no retention period is stated.","Transitional rules: the existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 exclude only the distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point; whether they reach this duty was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-deb5acad-1ee4-4256-906a-17370f0b9c32, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found combined art. 5.17.4.1.14, §§ 1 and 2, arts. 5.17.4.1.19 and 5.17.4.1.20 and annex 5.17.2, with prohibitions and annex rules filed as conditions; this record states art. 5.17.4.1.19 (certificates), with the scope of art. 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2. Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: a contractor that cleans, repairs or places tanks for customers could keep the customer's approved procedure, certificates and the standard used on the work order as documents; Flie must not approve procedures or decide compliance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-deb5acad-1ee4-4256-906a-17370f0b9c32","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.19 (certificates)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e6","e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.1, Art. 5.17.4.1.2, Art. 5.17.4.1.19. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e9) required the stricter rules only from 1 June 2016; art. 5.17.4.1.19 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02

- inputSha256: `79c17051c47d56025a05128742a1ff38ec4e4e2e257b2a97caed3d8da8290685`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (cited), flemish-vlarem-ii-1995/p-ae2463e9880941c278caabf4 (cited), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (cited), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (context), flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-b95b1a92e573493492d2bc08 (context), flemish-vlarem-ii-1995/p-65acd787428e85290efed60b (cited), flemish-vlarem-ii-1995/p-80dd5837db061cfd140ad471 (context), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (cited), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-8b7ae6217e86f24e31c9bb9a (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-244cdb32-86ef-4e82-9ea9-ab0ee7ccec02","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 §§ 1-3 and 5 (outdoor noise of new class 1 and 2 installations and of changes to existing ones, version from 4 October 2014): the specific outdoor noise is limited, depending on the original ambient LA95,1h, to that ambient level minus 5 dB(A) and the annex 4.5.4 guide values (ambient at or above the annex 2.2.1 guide value), to the ambient level and the annex 4.5.4 guide values minus 5 dB(A) (lower, in areas 1°, 4°, 6° or 7° of annex 2.2.1), or to the annex 4.5.4 guide values minus 5 dB(A) (lower, in areas 2°, 3°, 5°, 8°, 9° or 10°); for incidental, fluctuating, intermittent or impulsive noise the annex 4.5.5 guide values are applied to the annex 4.5.4 value minus 5 dB(A); under art. 4.5.1.1 § 2 not during actual building, demolition or road works and unless the decree sets other provisions for a category of installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT\nOverdag | ‘s Avonds | ‘s Nachts"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"4˚ Woongebieden | 45 | 40 | 35"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"10° Agrarische gebieden | 45 | 40 | 35"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbf8cc3216ae0602702e5d5b","versionStart":"2014-10-04","quote":"§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 van dit besluit aangegeven richtwaarde voor de verschillende gebieden verminderd met 5 dB(A)."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22a96af34aa7779253a26a02","versionStart":"2022-11-26","quote":"ART. 4.5.1.1. (vanaf 2022-11-26)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"BIJLAGE 2.2.1. (vanaf 2014-10-04)"}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a changed part of an existing class 1 or 2 installation.","evidenceIds":["e2","e7"]},"action":{"text":"Limits the specific noise the installation produces in the open air to the levels derived from the original ambient noise and the annex guide values.","evidenceIds":["e2","e4","e6","e14"]},"conditions":[{"text":"The outdoor limit depends on whether the original ambient LA95,1h is at or above the annex 2.2.1 guide value or lower, and on the area type of annex 2.2.1.","evidenceIds":["e1","e3","e5"]},{"text":"Where the outdoor noise of an installation is incidental, fluctuating, intermittent or impulsive, the annex 4.5.5 guide values are applied to the applicable value, which is the annex 4.5.4 guide value for the area minus 5 dB(A) (§ 5).","evidenceIds":["e14"]},{"text":"Art. 4.5.1.1 § 2 (version from 26 November 2022): section 4.5.3 applies unless the decree sets other provisions for certain categories of installations.","evidenceIds":["e15"]}],"exceptions":[{"text":"Art. 4.5.1.1 § 2: section 4.5.3 does not apply during the actual building, demolition or road works (eigenlijke bouw-, sloop- of wegenwerken).","evidenceIds":["e15"]}],"quantities":[{"text":"Ambient LA95,1h minus 5 dB(A); annex 4.5.4 guide values minus 5 dB(A).","evidenceIds":["e2","e4","e6"]},{"text":"Annex 2.2.1 outdoor values in dB(A) (day / evening / night), for example: rural areas and holiday-residence areas 40/35/30; residential areas 45/40/35; agricultural areas 45/40/35; industrial, service, public-facility areas and extraction areas during extraction 60/55/55; where an area falls under several rows the highest value applies.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Section 4.5.3 is headed ‘Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2’.","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.5.3.1 in its version from 4 October 2014 and art. 4.5.1.1 in its version from 26 November 2022 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read. Annex 2.2.1 is cited in its version from 4 October 2014.","Wording difference, recorded with both readings: art. 4.5.3.1 calls the annex 2.2.1 values 'richtwaarde(n)' (guide values), while annex 2.2.1 heads its table 'MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT' (environmental quality standards); the numbers are the same table either way. Only some rows of annex 2.2.1 are repeated here; the others (areas 2°, 3°, 6°-9°) are in the same passage.","The annex 4.5.4 and 4.5.5 guide values and the day, evening and night periods were not read for this record. The annex 4.5.4 guide values and the rules for existing installations are proposed in lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d and lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d. The indoor limit of § 4 is stated in lk-04df1663-0249-4eb2-82e1-7fe0f1dbad36.","What counts as actual building, demolition or road works, and which categories of installations have other provisions elsewhere in the decree, was not researched; construction works on a site are not, as such, classified installations, and this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1e9b9015-0166-45d9-adf1-691ab5e839e0, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the outdoor limit of §§ 1-3 with § 5 and the chapter scope of art. 4.5.1.1 § 2. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e16","e17","e19"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 4.5.1.1, Art. 4.5.3.1 and annex 2.2.1 (from 4 October 2014). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7

- inputSha256: `27e35aebacac8e9ffc20e523ec25f497aa86f689972216d5d4e7e8bc1c6a140b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (cited), flemish-vlarem-ii-1995/p-c26f9bfb08b51290131f44b3 (context), flemish-vlarem-ii-1995/p-a209d0c092ca5b2359008444 (context), flemish-vlarem-ii-1995/p-ea87a60c85f77c79822a97e0 (cited), flemish-vlarem-ii-1995/p-9c68a88d9cea30c73006e2d3 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7","kind":"prohibition","title":"VLAREM II art. 5.17.4.1.5, § 3 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): in the stores and in the zones bounded by the separation distances or screens of annex 5.17.1, no manufacturing or other treatment operation unrelated to the storage and transfer of the products may be carried out; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea87a60c85f77c79822a97e0","versionStart":"2015-06-01","quote":"§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in bijlage 5.17.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4); the article is worded passively. The prohibition is impersonal and binds whoever works in the store.","evidenceIds":["e1","e5"]},"action":{"text":"Does not carry out any manufacturing or other treatment operation unrelated to the storage and transfer of the products in the stores or in the zones bounded by the separation distances or screens of annex 5.17.1.","evidenceIds":["e5"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa; passages: p-ea87a60c85f77c79822a97e0 (§ 3), p-34afae6c34865232b4f3d09c (heading), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","The ban on 'manufacturing or other treatment' in the store has no stated exception for small jobs; whether, for example, mixing or decanting on a depot counts as transfer ('overslag') was not determined.","Transitional rules: art. 5.17.4.1.5 has no transitional provision of its own in the archive. The existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 (distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point do not apply to existing tanks) concern tanks; whether they reach this article was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found bundled the separately amendable duties of art. 5.17.4.1.5, §§ 1 to 4 and omitted the scope and exclusions of arts. 5.17.4.1.1 and 5.17.4.1.2; this record states § 3 as a prohibition (it was filed as a condition in the original). Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: Flie can at most record the storage, the classification typed by the office and related documents and show this condition as advice; it must not decide that a storage complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.5, § 3 (no manufacturing or treatment in the store)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e6","e7","e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.1, Art. 5.17.4.1.2, Art. 5.17.4.1.5. An earlier version may have applied before this date. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e9) required the stricter rules only from 1 June 2016; art. 5.17.4.1.5 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-27c54307-c659-4b69-bd93-9be625436ca4

- inputSha256: `7f810158e66e5ba02d1afba9f76a5237552ef392654ea04ba1008fa94cfce564`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (cited), flemish-vlarem-ii-1995/p-950dbf47c240ce4bd0e433d0 (cited), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (cited), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-2631623fb3c5a7b09c7133a0 (context), flemish-vlarem-ii-1995/p-85fb285e0fb4d786b5312277 (cited), flemish-vlarem-ii-1995/p-33beaf826a54583fdf10ff9f (context), flemish-vlarem-ii-1995/p-72401a8366bf991af7c2b787 (context), flemish-vlarem-ii-1995/p-4665d6b6ecf51740dfb890d0 (cited), flemish-vlarem-ii-1995/p-06a6caea1ef42406a007a563 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-vlarem-ii-1995/p-60ef837594079c0fe21bc77b (context), flemish-vlarem-ii-1995/p-f9c10cae8657cc8bda992cb0 (cited), flemish-vlarem-ii-1995/p-795791dc6947cbee9fcb35ee (context), flemish-vlarem-ii-1995/p-061c1eacd77b1e4a7d9def53 (cited), flemish-vlarem-ii-1995/p-a9fd5c596781393e2a740047 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9bb708be81380d92da95c34d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d2319eed8dbcef4a7ae56d51 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bded798abb0c21e69b4de40a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27c54307-c659-4b69-bd93-9be625436ca4","kind":"obligation","title":"VLAREM II art. 5.17.3.2.2 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): a safety screen is of masonry at least 18 cm thick, of concrete at least 10 cm thick or of another material whose thickness gives an equivalent fire resistance, is at least 2 m high and rises at least 0.5 m above the maximum height of the stored containers; for open-air stores up to and including 10,000 l water capacity a tight, non-combustible screen suffices; in a closed store, the safety screens, partitions or walls around the storage zones must moreover reach the ceiling or be at least 3 m high and exceed the gas containers by at least 1 m (art. 5.17.3.2.6 § 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5dddf9c7177d7947f7f4e93","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.2. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-950dbf47c240ce4bd0e433d0","versionStart":"2015-06-01","quote":"§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-950dbf47c240ce4bd0e433d0","versionStart":"2015-06-01","quote":"Voor de opslagplaatsen in open lucht tot en met een waterinhoud van 10.000 l volstaat een dicht en onbrandbaar scherm."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6e03e56d50c8a497c5ab9568","versionStart":"2015-06-01","quote":"§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85fb285e0fb4d786b5312277","versionStart":"2015-06-01","quote":"§2. De scheidingsafstanden, vermeld in pargaraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De wanden van de lokalen die dienst doen als gesloten opslagplaats beantwoorden aan de voorschriften van artikel 5.17.3.2.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4665d6b6ecf51740dfb890d0","versionStart":"2015-06-01","quote":"De veiligheidsschermen, tussenschotten of muren rondom de stockeringszones, reiken ofwel tot aan de zoldering of hebben een minimale hoogte van drie meter en overstijgen de gasrecipiënten met ten minste een meter."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5dddf9c7177d7947f7f4e93","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.2. (vanaf 2015-06-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9c10cae8657cc8bda992cb0","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.4. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-061c1eacd77b1e4a7d9def53","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.6.. (vanaf 2015-06-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e19","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e20","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d2319eed8dbcef4a7ae56d51","quote":"§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft."}],"actor":{"text":"The operator of an installation of rubric 17.1.2.1 (store of dangerous gases in portable containers) that has a safety screen.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Builds the safety screen of masonry of at least 18 cm, concrete of at least 10 cm or another material of equivalent fire resistance, at least 2 m high and at least 0.5 m above the highest stored containers.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The article applies to any safety screen of the store. Within the subsection a screen is used, for example, to reduce the separation distances of art. 5.17.3.2.4 (the distance measured horizontally around the screen must still reach the minimum distance), and the walls of a closed store must meet this article (art. 5.17.3.2.6 § 4, second paragraph).","evidenceIds":["e7","e8"]},{"text":"Closed stores: the safety screens, partitions or walls around the storage zones either reach the ceiling or have a minimum height of three metres and exceed the gas containers by at least one metre (art. 5.17.3.2.6 § 4, last paragraph, stated in lk-ac330be8-23f6-4ec2-bce7-40b1caf5dad4). That rule applies alongside § 2 of this article, so for those screens in a closed store the 2 m / 0.5 m height of § 2 is not enough on its own.","evidenceIds":["e11"]}],"exceptions":[{"text":"For open-air stores up to and including 10,000 l water capacity a tight, non-combustible screen suffices instead of the masonry, concrete or equivalent screen of § 1, first sentence; the height rule of § 2 is not relaxed by this sentence.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Masonry ≥ 18 cm or concrete ≥ 10 cm; height ≥ 2 m and ≥ 0.5 m above the stored containers; open-air relief up to and including 10,000 l water capacity; in closed stores, screens around storage zones up to the ceiling or ≥ 3 m and ≥ 1 m above the containers.","evidenceIds":["e2","e3","e4","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.2 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified, and in which class, is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2. Art. 3.2.3.3 makes existing storage of dangerous products meet the stricter provisions relating to the CLP adaptation from 1 June 2016 where running permit conditions are less strict (no article of subsection 5.17.3.2 is in its 1 June 2018 list), and art. 3.2.3.2 keeps stricter running conditions in force. Whether this article is such a CLP-adaptation provision for a given store, and whether other transitional rules exist, was not established and stays unknown.","Reading: § 2 (height) is stated for 'het scherm' without limitation, so it is read as applying also to the tight, non-combustible screen allowed for small open-air stores; the text does not say so expressly.","For Flie: a company's depot cylinder store is the operator's installation; Flie can at most show this rule as advice next to the depot record the office keeps (classification, permit reference, expert certificates). Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-3ddd2dff-ede9-4733-8c31-a435c88180b5, which bundled five separately amendable articles of subsection 5.17.3.2 (arts. 5.17.3.2.2 and 5.17.3.2.5 to 5.17.3.2.8); this record states art. 5.17.3.2.2 only, with its scope and the transitional rules. The original keeps its text and history.","Research package rq-ae972fa64189d2e143722ade5af75d27 (flemish-vlarem-ii-1995), inherited from the original.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): added the stricter height rule of art. 5.17.3.2.6 § 4, last paragraph, for safety screens, partitions or walls around storage zones in closed stores, which applies alongside § 2 of this article.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3ddd2dff-ede9-4733-8c31-a435c88180b5","evidenceIds":["e1","e2","e3","e4"],"note":"Successor of the compound original for one article, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"],"note":"Section 5.17.3 was replaced from 1 June 2015 by the Flemish Government decree of 16 May 2014 (e19), which holds the quoted rule in the same wording (e20); the archived Codex versions of the quoted articles of section 5.17.3 also start on that date. The later version start of 5 September 2016 belongs only to the transitional art. 3.2.3.3 (e12). For existing storage with less strict running conditions the stricter rules applied from 1 June 2016 (e9)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f

- inputSha256: `3cc45034d4b78f3977cf1e6279388138c8e1215c8fbe0f165d89f2d0c67ce601`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (context), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (cited), flemish-vlarem-ii-1995/p-482fd8346676f6d5a0d5de2d (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-44f7b0b850bf80cba58b0d57 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d16c2c194f8eba03e61ba76e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8eb6784b6bbbc954a2ecdc86 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-41115bdcce1ec5d14a90605f (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-52c1f0d87a850dffd41d6220 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-4c4816cc0537a910d400a534 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f","kind":"prohibition","title":"VLAREM II art. 5.17.3.1.2 § 4 (rubric 17.1.2): GHS02 group 1 gases may not be stored at any place within the installation where the temperature can exceed 40 °C because of heat of technological origin","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de5480707bfc272bbee08610","versionStart":"2019-10-01","quote":"Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d16c2c194f8eba03e61ba76e","quote":"Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e7","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-52c1f0d87a850dffd41d6220","versionStart":"2019-10-01","quote":"In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator (exploitant) of an installation of rubric 17.1.2, or the operator's appointee.","evidenceIds":["e1"]},"action":{"text":"Store no GHS02 group 1 gases at any place in the installation where heat of technological origin can raise the temperature above 40 °C.","evidenceIds":["e2"]},"quantities":[{"text":"40 °C, from heat of technological origin.","evidenceIds":["e2"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.17.3.1.2 is shown '(vanaf 2019-10-01)' and the table of contents of the 13 December 2026 copy lists it as '01/10/2019 - ...' with no end date. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Section 5.17.3 applies to installations of rubric 17.1.2 (art. 5.17.3.1.1 § 1, read as context). Whether a company's storage of propane, acetylene or other GHS02 gas cylinders is classified under rubric 17.1.2, and from which quantity, depends on the classification list (not checked here); the environmental permit may set other or additional conditions.","§ 4 covers every place within the installation, not only the rooms or places of § 1. Heat from sunlight or other non-technological sources is not addressed by this paragraph.","LR5 improvement 2026-12-15: split from the compound record lk-01288f19-9684-4e17-9b7a-121f235192ac, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled independently amendable bans of art. 5.17.3.1.2 §§ 3-4, each with its own exceptions; this record states the § 4 ban on storage where technological heat can exceed 40 °C. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-01288f19-9684-4e17-9b7a-121f235192ac","evidenceIds":["e1"],"note":"Atomic successor: art. 5.17.3.1.2 § 4 (no storage above 40 °C from technological heat)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e4","e5","e6","e7","e8"],"note":"Section 5.17.3 was replaced from 1 June 2015 by the Flemish Government decree of 16 May 2014 (e5), which holds the quoted rule in the same wording (e6). The archived Codex version of Art. 5.17.3.1.2 starts on 1 October 2019 (e3), but that amendment only replaced one word in § 3, 4° (e7), which this record does not state. Existing storage (art. 3.2.3.1: in general storage permitted, notified or present on 1 June 2015): where its running conditions were less strict on the adaptation to the CLP Regulation, art. 3.2.3.3 (e8) required the stricter rules only from 1 June 2016; art. 5.17.3.1.2 is not among the provisions deferred to 1 June 2018. Those dates have passed; whether this rule was stricter for a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-324c8a68-5284-43c8-874b-beb0507442c4

- inputSha256: `d56c446328b8711a3f3cdea7b7936b3ad503b29b5ee90dec49491985a1bbfe72`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81"}`
- passages: flemish-vlarem-ii-1995/p-858ab27ae51e32ebd65304e8 (context), flemish-vlarem-ii-1995/p-9d19fa59be023eef7ca92174 (cited), flemish-vlarem-ii-1995/p-bb7fd8af0417ac58b3a1bc5a (context), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (cited), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context), flemish-vlarem-ii-1995/p-382c93e630ff33f217c011c0 (cited), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (context), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-ee8aba5c441d8fc671e6bfe0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41d58a8b789f870c35028ca0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-950c195b0d9237e9a5be8319 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0bbc5a54af37fc82c64a4410 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7310c407f712e18e2a564e24 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f35bd20b1936180a1851a783 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-069e45f81757a3a56b3b9d1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-324c8a68-5284-43c8-874b-beb0507442c4","kind":"prohibition","title":"VLAREM II art. 5.17.2.2 § 2 (from 1 June 2015), aerosol stores of rubric 17.1.1: the store may not be set up in a basement, nor under or above inhabited rooms or rooms with permanent occupancy","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d19fa59be023eef7ca92174","versionStart":"2015-06-01","quote":"§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen of lokalen met permanente bezetting."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1642a97111fc44b1195a540","versionStart":"2015-06-01","quote":"ART. 5.17.2.1. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"ART. 5.17.2.5. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"2° artikel 5.17.2.1 tot en met 5.17.2.5 worden vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f35bd20b1936180a1851a783","quote":"§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen of lokalen met permanente bezetting."}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1 (the paragraph is impersonal or passive; the operator is the addressee by context).","evidenceIds":["e2"]},"action":{"text":"Do not set up the store in a basement, nor under or above inhabited rooms or rooms with permanent occupancy.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5.17.2.2 in the version from 1 June 2015.","evidenceIds":["e3"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products had to meet the stricter rules from 1 June 2016 (art. 5.17.2.2 is not among the provisions deferred to 1 June 2018). Art. 5.17.2.5 defers only art. 5.17.2.3 § 3 and art. 5.17.2.4 for stores permitted on 1 June 2015. All these dates have passed.","evidenceIds":["e4","e5"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","The transitional rule of art. 5.17.2.5 does not defer this paragraph; whether a store set up before 1 June 2015 in such a place had to move is not stated in the archived transitional articles and stays unknown.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the location ban (§ 2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e1"],"note":"Location part of the compound record. e1, e2, e3, e5 repeat the original's e7, e2, e5, e13."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e2"],"note":"The rule binds only stores classified in rubric 17.1.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"],"note":"Arts. 5.17.2.1 to 5.17.2.5 were replaced from 1 June 2015 by the Flemish Government decree of 16 May 2014 (e10, e11), which holds the quoted rule in the same wording (e12); the archived Codex versions of these articles also start on that date. The later version start of 5 September 2016 belongs only to the transitional art. 3.2.3.3 (e6). For existing storage with less strict running conditions the stricter rules applied from 1 June 2016 (e4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-391ede92-3c5f-43a2-977c-06a3fb93cc54

- inputSha256: `32bdca6f208a764b78c0799e9e248c7db26ca339121cc68f3e005b81f6592edb`
- dependencyDigests: `{"lk-2f6c7146-471c-40f7-97d3-829e1a202221": "0ee8812502d371cedeff466303b49ab4f488c20ec250b42fc248fe85cd120a81"}`
- passages: flemish-vlarem-ii-1995/p-382c93e630ff33f217c011c0 (cited), flemish-vlarem-ii-1995/p-858ab27ae51e32ebd65304e8 (cited), flemish-vlarem-ii-1995/p-9d19fa59be023eef7ca92174 (context), flemish-vlarem-ii-1995/p-a1642a97111fc44b1195a540 (cited), flemish-vlarem-ii-1995/p-cae31b858a531cfc312ddef3 (cited), flemish-vlarem-ii-1995/p-a977df353f32fb392cca35ec (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-a98b71a80a05bbbdf036b7f4 (context), flemish-vlarem-ii-1995/p-e2042a097737732c06c73415 (cited), flemish-vlarem-ii-1995/p-09e0b96e0388221e54efb36e (context), flemish-vlarem-ii-1995/p-ee8aba5c441d8fc671e6bfe0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41d58a8b789f870c35028ca0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-950c195b0d9237e9a5be8319 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0bbc5a54af37fc82c64a4410 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-391ede92-3c5f-43a2-977c-06a3fb93cc54","kind":"obligation","title":"VLAREM II art. 5.17.2.2 § 1 (from 1 June 2015), aerosol stores of rubric 17.1.1: aerosols are stored protected from the sun and are not exposed to temperatures above 50 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-858ab27ae51e32ebd65304e8","versionStart":"2015-06-01","quote":"§1. De opslag van aerosolen gebeurt beschermd van de zon en wordt niet blootgesteld aan temperaturen boven 50 °C."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cae31b858a531cfc312ddef3","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-382c93e630ff33f217c011c0","versionStart":"2015-06-01","quote":"ART. 5.17.2.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a1642a97111fc44b1195a540","versionStart":"2015-06-01","quote":"ART. 5.17.2.1. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2042a097737732c06c73415","versionStart":"2015-06-01","quote":"ART. 5.17.2.5. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-950c195b0d9237e9a5be8319","quote":"Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:"}],"actor":{"text":"The operator of an aerosol store classified in rubric 17.1.1 (the paragraph is impersonal or passive; the operator is the addressee by context).","evidenceIds":["e2"]},"action":{"text":"Store the aerosols protected from the sun and do not expose them to temperatures above 50 °C.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: section 5.17.2 applies to installations classified in rubric 17.1.1 (stores of aerosols bearing at least one hazard pictogram, combined net content from 300 l; see lk-2f6c7146-471c-40f7-97d3-829e1a202221).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5.17.2.2 in the version from 1 June 2015.","evidenceIds":["e3"]},{"text":"Existing storage: under art. 3.2.3.3 (version from 5 September 2016), where current permit conditions were less strict on adaptation to the CLP Regulation, existing storage of dangerous products had to meet the stricter rules from 1 June 2016 (art. 5.17.2.2 is not among the provisions deferred to 1 June 2018). Art. 5.17.2.5 defers only art. 5.17.2.3 § 3 and art. 5.17.2.4 for stores permitted on 1 June 2015. All these dates have passed.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Not above 50 °C.","evidenceIds":["e1"]}],"limitations":["Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.2.1, 5.17.2.2 and 5.17.2.5 (from 1 June 2015), art. 5.17.2.4 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees behind these versions are not archived. None of the saved amending decrees of 12 September 2025 and 1 October 2026 amends these articles. Annex 1 (rubric 17.1.1) is quoted in the version from 3 November 2026 (version ID 1553166), where the industrial-emissions decree only added code M2 to the class 1 row and removed the annual-report column.","For Flie: at most an advisory note on a depot's material store; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-252b781d-e992-47f0-a5d8-201f9ad1a263 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of section 5.17.2 (arts. 5.17.2.1, 5.17.2.2, 5.17.2.4 and 5.17.2.5 and rubric 17.1.1); this record states only the sun and temperature rule (§ 1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-252b781d-e992-47f0-a5d8-201f9ad1a263","evidenceIds":["e1"],"note":"Temperature part of the compound record. e1, e2, e3, e5 repeat the original's e6, e2, e5, e13."},{"type":"DEPENDS_ON","target":"lk-2f6c7146-471c-40f7-97d3-829e1a202221","evidenceIds":["e2"],"note":"The rule binds only stores classified in rubric 17.1.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e4","e6","e10"],"note":"Arts. 5.17.2.1, 5.17.2.2 and 5.17.2.5 apply in the quoted wording from 1 June 2015, the date on which the decree of 16 May 2014 (art. 260) replaced section 5.17.2. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only from 1 June 2016 (art. 3.2.3.3). That article is quoted in its version from 5 September 2016, which does not set the start of this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-39f0b999-7cf9-497e-869b-12b17770078d

- inputSha256: `5f176c6c05684af27148d78e170437ebedc703dff82530ac93bdcec8e753d85c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-32d1b431df1f0da22c14111f (context), flemish-vlarem-ii-1995/p-9648e4f076aec008c66d34ab (cited), flemish-vlarem-ii-1995/p-879662def1aa7a77cbb79392 (cited), flemish-vlarem-ii-1995/p-fc6d92a2ddc00c23bc8ea71d (cited), flemish-vlarem-ii-1995/p-de097f91043df45d9feee1bd (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-97ad954ef01bfd461d07cb05 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-159c6f8b2c506a1ff14ea4d7 (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-1b5dd071669e4dd3995b43c9 (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-53e1efceac135aefdbca2e9f (cited), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-d7be52a55217258785046c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39f0b999-7cf9-497e-869b-12b17770078d","kind":"obligation","title":"VLAREM II art. 4.1.12.1, incident prevention: the operator takes the necessary measures to prevent incidents and limit their consequences for people and the environment, including measures against spilled substances or contaminated fire-fighting water reaching groundwater, a public sewer, a watercourse or surface water, fire prevention and detection, emergency and intervention measures; it organises fire-fighting, the equipment and the capacity to collect contaminated fire-fighting water by a code of good practice after consulting the fire service; equipment is kept in good condition, frost-protected, signposted, accessible, well spread and ready for immediate use; the operator can show the measures to supervisors at any time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9648e4f076aec008c66d34ab","versionStart":"2013-09-20","quote":"ART. 4.1.12.1. (vanaf 2013-09-20)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"De exploitant voorziet in de nodige maatregelen om voorvallen en de gevolgen daarvan voor de mens en het leefmilieu te voorkomen of tot een minimum te beperken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"hij voorziet in de nodige maatregelen om te voorkomen dat accidenteel verspreide stoffen of verontreinigd bluswater rechtstreeks naar het grondwater, een openbare riolering, waterloop of om het even welke verzamelplaats van oppervlaktewateren worden afgevoerd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"hij voorziet in de nodige brandpreventiemaatregelen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"hij voorziet in de nodige detectie-, nood- en interventiemaatregelen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"De exploitant bepaalt de organisatie van de brandbestrijding, de brandbestrijdingsmiddelen en de capaciteit voor de opvang van verontreinigd bluswater volgens een code van goede praktijk en raadpleegt daarbij de bevoegde brandweer."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-879662def1aa7a77cbb79392","versionStart":"2013-09-20","quote":"De brandbestrijdingsmiddelen moeten in een goede staat verkeren, beschermd zijn tegen vorst, doelmatig gesignaleerd, gemakkelijk bereikbaar en oordeelkundig verdeeld worden en ze moeten onmiddellijk kunnen functioneren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fc6d92a2ddc00c23bc8ea71d","versionStart":"2013-09-20","quote":"De exploitant kan te allen tijde aan de toezichthouders aantonen dat hij de nodige maatregelen heeft voorzien."},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-97ad954ef01bfd461d07cb05","versionId":"1533300","versionStart":"2026-12-12","quote":"« voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;"},{"id":"e10","sourceId":"flemish-environment-eu-directives-amendment-decree-2013-06-07","passageId":"p-53e1efceac135aefdbca2e9f","versionStart":"2013-09-20","quote":"« voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;"}],"actor":{"text":"The operator of a classified installation in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Takes the necessary measures to prevent incidents and minimise their consequences, including containment of spills and contaminated fire-fighting water, fire prevention, and detection, emergency and intervention measures.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"An incident (voorval) is an event such as a fire, explosion or accidental emission caused by uncontrolled developments during the operation of an installation that may affect people or the environment immediately or later (art. 1.1.2).","evidenceIds":["e9"]},{"text":"Fire-fighting organisation, equipment and capacity to collect contaminated fire-fighting water follow a code of good practice, after consulting the competent fire service.","evidenceIds":["e6"]},{"text":"Fire-fighting equipment is in good condition, frost-protected, signposted, easily accessible, well distributed and ready for immediate use.","evidenceIds":["e7"]}],"timing":[{"text":"The operator can show the measures to the supervisors at any time.","evidenceIds":["e8"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-9648e4f076aec008c66d34ab, p-879662def1aa7a77cbb79392; context passages p-fc6d92a2ddc00c23bc8ea71d.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.12.1, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","Section 4.1.12 (risk control) was inserted by the Flemish government decree of 7 June 2013 from 20 September 2013 (table of contents). 'Voorval' (incident) is defined in art. 1.1.2 (now cited as a condition). The code of good practice was not identified.","For Flie: a depot or fuel-storage record could list the extinguishers and spill kits with an inspection date; Flie must not claim that the measures are sufficient.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-20","evidenceIds":["e1","e2","e10"],"note":"Art. 4.1.12.1 applies in the quoted version from 20 September 2013. The decree of 7 June 2013 (art. 38) inserted the definition of 'voorval' in art. 1.1.2 on the same date, in the same words; that article is quoted here in its version from 12 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-1995 p-12d5ea81176ccf5cd56f1719 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-baa7246814e9a438595fa3b9 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-vlarem-ii-1995 p-33c317f45e02e0d6680a9861 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-eaf762d50b8054626a1a598c (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§1. De verwarming van de lokalen waar brandbare vloeistoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brandrisico te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24, lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24, lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24, lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f, lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24, lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f, lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24, lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3, lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f, lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-3c68745423407e82addf1f99 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§2. In de lokalen waar brandbare vloeistoffen worden opgeslagen:
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies, opgesteld of geviseerd door de preventieadviseur of door de exploitant;
2° is het verboden te roken; dit rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing als dit pictogram is aangebracht bij de ingang van het bedrijf en als dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-df2e302690badd3223af614f (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§3. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de Elektrische Installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f0ef69085b21415b8b08555a (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c70776abac14429e019c3f23 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
ART. 3. (vanaf )
In artikel 1 van het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° vanaf 1 juni 2015 worden punt 20°, 21° en 24° opgeheven;
2° er worden een punt 87° tot en met 100° toegevoegd, die luiden als volgt:
“87° “verordening aquacultuur”:
verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
88° “aquacultuur”:
de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu; deze organismen blijven in de gehele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
89° “open aquacultuurvoorziening”:
een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die ontsnapping van gekweekte exemplaren of biologisch materiaal die kans maken op overleving en reproductie, voorkomen;
90° “gesloten aquacultuurvoorziening”:
een op het land gelegen voorziening waar:
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water teneinde te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen; alsmede
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
91° “dierlijke bijproducten”:
de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr.142/2011;
92° “verdrag van Helsinki" :
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-eed427ed5e2544b3dfa33cc1 (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
het verdrag betreffende de grensoverschrijdende gevolgen van industriële ongevallen, ondertekend in Helsinki op 17 maart 1992;
93° “afdeling, bevoegd voor milieueffectrapportering”:
de afdeling Milieu-, Natuur- en Energiebeleid van het Departement, zoals thans bepaald met toepassing van artikel 10 van het besluit van de Vlaamse Regering van 10 oktober 2003 tot regeling van de delegatie van beslissingsbevoegdheden aan de hoofden van de departementen van de Vlaamse ministeries;
94° “ARBIS”:
koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen.”;
95° “ingrijpende renovatie”:
renovatie waarvan de kosten hoger liggen dan 50 % van de investeringskosten voor een nieuwe vergelijkbare eenheid;
96° “kwalitatieve warmte-krachtkoppeling”:
warmte-krachtkoppeling die voldoet aan de voorwaarden voor kwalitatieve warmte-krachtkoppeling, gesteld in bijlage I bij het Energiebesluit van 19 november 2010;
97° “kosten-batenanalyse”:
een financieel-economische vergelijking tussen een installatie zonder benutting van restwarmte of aanwending van kwalitatieve warmtekrachtkoppeling en een gelijkwaardige installatie waarin restwarmte nuttig wordt gebruikt of die uitgebaat wordt als kwalitatieve warmtekrachtkoppeling, zoals beschreven in punt F19 van bijlage 4.B;
98° “aardgasopslag”:
de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
99° “aardgasaflevereenheden (homecompressors)”:
traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meerdere afleverslang(en);
100° “aardgasafleverinstallaties”:
inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, andere dan aardgasaflevereenheden, bestaande uit een of meerdere compressor(en), een eventuele aardgasopslag, en één of meerdere aflevertoestellen;”;
3° er worden vanaf 1 juni 2015 een punt 101° tot en met 108° toegevoegd, die luiden als volgt:
101° ”CLP-verordening“:
verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 en haar wijzigingen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cb7485f37cde7f4bcd2e88d (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
102° “gevaarlijke producten”:
stoffen en mengsels als vermeld in artikel 3 van de CLP-verordening
103° “gevaarlijke gassen”:
samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
104° “brandbare vloeistoffen”:
vloeistoffen op basis van etikettering niet gekenmerkt door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C of vloeibare brandstoffen op basis van etikettering niet gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 °C tot en met 250 °C.
105° “gevarenklasse”:
de aard van het fysische, gezondheids- of milieugevaar volgens de CLP-verordening;
106° “gevarencategorie”:
onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria volgens de CLP-verordening;
107° “gevarenpictogram”:
grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken volgens de CLP-verordening;
108° "opslagplaats":
de ruimten of plaatsen in gebouwen, ondergronds of in open lucht, waarin de in dit reglement bedoelde gevaarlijke producten in vaste houders of in verplaatsbare recipiënten zijn opgeslagen in een hoeveelheid die het dagverbruik (24 uur) overschrijdt; hierbij wordt verstaan onder:
a) “vaste houders”: houders welke worden gevuld of bijgevuld op de plaats van gebruik;
b) “verplaatsbare recipiënten”: houders welke worden gevuld of bijgevuld op een plaats andere dan de plaats van gebruik;
worden niet als opslagplaats beschouwd:
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-218c7035ec8812b27da51f98 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
d) geïntegreerde brandstoftanks bij vast opgestelde motoren zoals bij aggregaten, pompen, noodgeneratoren, en dergelijke, met een maximale waterinhoud van 1000 l.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cf6c5c187c96d9be2606f9c (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

```text
j) in rubriek 2.2.2, f), 2°, wordt in de kolom “Vlarebo” de letter “B” vervangen door de letter “A”;
k) in rubriek 2.2.2.g), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
l) in rubriek 2.2.2, g), 2°, wordt in de vijfde kolom “Coördinator” de letter “A” ingevoegd”;
m) in rubriek 2.2.3, tweede lid, wordt het woord “toepassing” vervangen door het woord “aanwending”;
n) in rubriek 2.2.3, a), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
o) in rubriek 2.2.3, b), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
p) in rubriek 2.2.3, b), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
q) in rubriek 2.2.3, c), 1°, worden in de kolom “bemerkingen” de letters “O” en “T” opgeheven;
r) in rubriek 2.2.3, c), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
s) in rubriek 2.2.3, c), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
t) in rubriek 2.2.3, e), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
u) in rubriek 2.2.3, f), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
v) rubriek 2.2.4 wordt vervangen door wat volgt:
“
2.2.4. | Dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011. Voor dierlijke bijproducten, andere dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van de rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van de rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van de rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3. 1° op- en overslag van dierlijke bijproducten 2° Opslag en activiteiten van a) categorie 3-materiaal b) categorie 2-materiaal c) categorie 1-materiaal | 2 2 1 1 | G,O,T,A G,O,T,A G,M,O,T G,M,O,T | N N B A | P P | J J | A A A A
”;
w) in rubriek 2.2.5, e), 1°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
x) in rubriek 2.2.5, f), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
y) in rubriek 2.3 wordt de zin “Het verbranden en meeverbranden van afvalstoffen al of niet met terugwinning van energie en/of stoffen, alsook het reinigen van recipiënten door uitbranden, zijn gerangschikt onder deze rubriek 2.3.” vervangen door de zin “Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3., ook als die handeling als een nuttige toepassing (terugwinning van energie en/of stoffen) wordt beschouwd.”;
z) in rubriek 2.3.3, a), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-058d4d43-7e59-4445-99c1-2c4932d54d24)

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

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc, lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc, lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5df915fc184ba86a0deb1fac (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor nieuwe houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cf602cafe812656eb5ce3a35 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc688c7f6579dc8c51b30155 (cited by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7dc5d8d52b58cae05b497935 (context by lk-09a08bb2-cde2-4c9a-91d3-90748c1431fc)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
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

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3, lk-234cf32d-6df9-4ffc-9756-0b7076994f6b, lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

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

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-0b77502a-857e-4527-bca9-97f3298afdb3)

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

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-1995 p-d1c3a53cf2b33ec7312251a9 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde stockeringszone worden gestockeerd op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.2.4, tussen deze groepen nul meter bedraagt.
```

### flemish-vlarem-ii-1995 p-8a03fb132ad38e2ea968c673 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-8fe9356377841d6e67e8801d (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte. Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7f5dfb4cd7fb938b57659c84 (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde stockeringszone worden gestockeerd op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.2.4, tussen deze groepen nul meter bedraagt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c54e96cf32491adcda029766 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a)

```text
§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1f4fb42ab9b95b5adc1cca90 (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte. Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien.
```

### flemish-vlarem-ii-1995 p-6e03e56d50c8a497c5ab9568 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-b5d8db85054efe8ad7c1ca11 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3, lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-a0607c44cfb492fa8d2966c4 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Tussen deze verschillende stockeringszones bestaan minimum de afstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-61d820967dd0edbe4959f799 (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a47ca30f97fa288a2a5867a6 (cited by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f219cb895a697ce6b8ba942a (context by lk-115fdea8-f702-435a-9dbb-8ed4b5a84d6a, lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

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

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6b0e1028f48acd7acb65d3f0 (context by lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
Art. 5.17.3.2.3. Inrichting opslagplaatsen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-4327bac8b0c84a51fad0b2a0 (cited by lk-14afeed7-d53a-4ab0-ad73-c3e34a8c59d3)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd.
Tussen deze verschillende stockeringszones bestaan minimum de afstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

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

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-753a0f5c3cc660c4dd19e5b3 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§1. Binnen de zone van de opslagplaatsen voor gassen gerangschikt in groep 1 of in groep 2, begrensd door de afstanden, vermeld in artikel 5.17.3.3.3, is het verboden te roken, met brandende voorwerpen of elektronische toestellen die ontstekingsbronnen bevatten, binnen te dringen, vuur te maken, verdampers met blote vlam te gebruiken, hout, houtkrullen en andere gemakkelijk brandbare stoffen, gedroogd gras en struikgewas inbegrepen, te laten liggen.
Het rookverbod en het verbod vuur of open vlam te gebruiken wordt op de houders of in de nabijheid ervan in overeenstemming met de reglementair voorgeschreven pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-ba93d4597bab6d768083e3e6 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§2. In de zone, vermeld in paragraaf 1, is de aanwezigheid van rioleringsputten of van aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking in alle omstandigheden verzekerd is.
```

### flemish-vlarem-ii-1995 p-71b1f284221cf267c07fe95b (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
§3. De houders, steunen en metalen toebehoren van houders van gassen gerangschikt in groep 1, worden met de aarde verbonden, zodanig dat de statische elektriciteit, die eventueel ontwikkeld wordt, afgeleid wordt.
Bij het overtappen staan de tankwagens en de spoortankwagens onder dezelfde spanning als de buisleidingen van de vaste installatie.
Zij worden onbeweeglijk gemaakt door middel van remmen en aangepaste wiggen.
```

### flemish-vlarem-ii-1995 p-2891c03bb3f592263ca93097 (cited by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.3.14. (vanaf 2015-06-01)
Bescherming tegen brand<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-8fedee67080b277e8e2714c6 (context by lk-171c35bc-d259-4768-9ab6-cbfb85fa18f3)

```text
ART. 5.17.3.3.13. (vanaf 2015-06-01)
Afsluiting van houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
De pompen en de houders worden omringd door een stevige en onbrandbare afsluiting. De toegang binnen deze afsluiting is verboden aan elke persoon die er door zijn dienst niet geroepen is. Het toegangsverbod wordt op zichtbare wijze op de afsluiting vermeld.
Wat de houders met een inhoudsvermogen kleiner of gelijk aan 3000 liter bovengronds of 5000 liter ondergronds betreft, mag deze afsluiting afgeschaft worden, op voorwaarde dat de bijhorigheden behalve magnetische inhoudmeter en veiligheidsklep, die zouden kunnen lekken, van een beschermingskap voorzien zijn.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4ac059135bd19e5b76dfd2f8 (context by lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5)

```text
§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (cited by lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-5ffa5b5d16b5b38545c5541f (context by lk-1797bc92-7d1f-423d-9530-c8ee34e0eec5)

```text
ART. 5.17.4.1.14. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a9a175ff1f42b562d0801121 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 5.17.3.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-54ab530d62c66670cbc78c31 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-vlarem-ii-1995 p-ff407198d1e846efc2de940c (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-be47f80269f773bfc4a1e855 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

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

### flemish-vlarem-ii-1995 p-de5480707bfc272bbee08610 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-498a0d45f8cdc2a79495e7a4 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-vlarem-ii-1995 p-7c8a1330510a2c9e0910027b (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-vlarem-ii-1995 p-3ba247681fefea1e3131dfc6 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-0ecb781c19230a199877200b (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 5.17.1.4. (vanaf 2019-10-01)
De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-27c54307-c659-4b69-bd93-9be625436ca4, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-7bcf00857e9a1063bbcad063 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§2. De verwarmingstoestellen zijn zodanig geplaatst dat zij de wand van de gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-072c896c429f8d036a3ac8fb (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
ART. 5.17.3.2.9. (vanaf 2015-06-01)
Elektriciteit - Rook- en vuurverbod<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bd8e0cfdf9099161560e276b (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-44f7b0b850bf80cba58b0d57 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d16c2c194f8eba03e61ba76e (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-41115bdcce1ec5d14a90605f (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-52c1f0d87a850dffd41d6220 (cited by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART 135. (vanaf 2019-10-01)
In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-4c4816cc0537a910d400a534 (context by lk-229cb81a-a65f-4372-96df-fa4500d5d286, lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART 136. (vanaf 2019-10-01)
In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-vlarem-ii-1995 p-ff2e23733695354c79573c96 (context by lk-234cf32d-6df9-4ffc-9756-0b7076994f6b)

```text
§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f917756f147a7a12c03d2d71 (cited by lk-234cf32d-6df9-4ffc-9756-0b7076994f6b)

```text
ART. 5.17.4.1.19. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee2f6996f72f27854259829 (context by lk-234cf32d-6df9-4ffc-9756-0b7076994f6b)

```text
ART. 5.17.4.1.20. (vanaf 2015-06-01)
Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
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

### flemish-vlarem-ii-1995 p-c26f9bfb08b51290131f44b3 (context by lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§1. Met behoud van de toepassing van verdere bepalingen worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij: <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-a209d0c092ca5b2359008444 (context by lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§2. Als in de inrichting diverse producten, die gekenmerkt worden door verschillende gevarenpictogrammen, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.17.1.
Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-ea87a60c85f77c79822a97e0 (cited by lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in bijlage 5.17.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-9c68a88d9cea30c73006e2d3 (context by lk-24f9ebc8-2137-4f18-8d5d-b66e2b50fec7)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-950dbf47c240ce4bd0e433d0 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft. Voor de opslagplaatsen in open lucht tot en met een waterinhoud van 10.000 l volstaat een dicht en onbrandbaar scherm.
```

### flemish-vlarem-ii-1995 p-2631623fb3c5a7b09c7133a0 (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§1. Tussen een stockeringszone voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4, enerzijds en de stockeringszones voor gassen gerangschikt in andere dan de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede de elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, zoals in bijlage 5.17.1 aangegeven. Afhankelijk van de opslagcapaciteit gelden overeenkomstig deze bijlage verschillende scheidingsafstanden.
De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden vermeld in de tabel van bijlage 5.17.1. (bijvoorbeeld 600 l gas gekenmerkt door gevarenpictogram GHS02 van groep 1 ten opzichte van 3000 l gas gekenmerkt door gevarenpictogram GHS03 van groep 3 geven twee meter scheidingsafstand voor groep 1 ten opzichte van groep 3 en tevens vijf meter voor groep 3 ten opzichte van groep 1; de in acht te nemen minimumafstand is in dit geval dus vijf meter).
```

### flemish-vlarem-ii-1995 p-85fb285e0fb4d786b5312277 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§2. De scheidingsafstanden, vermeld in pargaraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde stockeringszone en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de in minimale scheidingsafstanden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-33beaf826a54583fdf10ff9f (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.5. (vanaf 2015-06-01)
Bouw van de open opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-72401a8366bf991af7c2b787 (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§3. Als de gesloten opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-vlarem-ii-1995 p-4665d6b6ecf51740dfb890d0 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§4. De lokalen die als gesloten opslagplaatsen dienen, zijn volledig gebouwd uit onbrandbare materialen.
De wanden van de lokalen die dienst doen als gesloten opslagplaats beantwoorden aan de voorschriften van artikel 5.17.3.2.2.
De deuren draaien naar buiten open. Het gebruik van rollende panelen of rolluiken is nochtans toegelaten op voorwaarde dat ze onbrandbaar zijn en dat deze panelen, rolluiken, of de opslagplaats een of meer deuren bevatten die aan het hiervoor vermeld voorschrift voldoen.
De vensters hebben vaste ramen met gewapend glas.
De veiligheidsschermen, tussenschotten of muren rondom de stockeringszones, reiken ofwel tot aan de zoldering of hebben een minimale hoogte van drie meter en overstijgen de gasrecipiënten met ten minste een meter.
```

### flemish-vlarem-ii-1995 p-06a6caea1ef42406a007a563 (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§5. De gesloten opslagplaatsen zijn zodanig opgevat dat een doelmatige verluchting verzekerd is. Openingen die een verbinding met de buitenlucht geven, zijn zowel kort bij de vloer als in het bovenste gedeelte van elk afzonderlijk compartiment van de opslagplaats aangebracht. Deze openingen zijn voorzien van onbrandbaar traliewerk of rooster. De plaats en grootte van de openingen dienen in functie van de opslagcapaciteit oordeelkundig bepaald.
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-60ef837594079c0fe21bc77b (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren.
```

### flemish-vlarem-ii-1995 p-f9c10cae8657cc8bda992cb0 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.4. (vanaf 2015-06-01)
Scheidingsafstanden voor open en gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-795791dc6947cbee9fcb35ee (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§3. Als de open opslagplaats gassen van groep 1 bevat, is het eventueel aanwezige dak gebouwd uit onbrandbare materialen en mag hoe dan ook slechts voor maximaal 20 % bestaan uit doorschijnend en zelfdovend materiaal.
```

### flemish-vlarem-ii-1995 p-061c1eacd77b1e4a7d9def53 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
ART. 5.17.3.2.6.. (vanaf 2015-06-01)
Bouw van de gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-a9fd5c596781393e2a740047 (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§1. De vloer van de opslagplaats bestaat uit een weerstandbiedend en ondoordringbaar materiaal en is aldus aangelegd dat de stabiliteit van de recipiënten verzekerd is.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9bb708be81380d92da95c34d (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
Art. 5.17.3.2.2. Veiligheidsscherm
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d2319eed8dbcef4a7ae56d51 (cited by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§1. Het veiligheidsscherm is ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficiënt heeft. Voor de opslagplaatsen in open lucht tot en met een waterinhoud van 10.000 l volstaat een dicht en onbrandbaar scherm.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bded798abb0c21e69b4de40a (context by lk-27c54307-c659-4b69-bd93-9be625436ca4)

```text
§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-482fd8346676f6d5a0d5de2d (context by lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
ART. 5.17.4.1.3. (vanaf 2019-10-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8eb6784b6bbbc954a2ecdc86 (context by lk-31e6e3d6-d2cc-4ade-acb1-0d12b89f212f)

```text
Art. 5.17.3.1.3. De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-858ab27ae51e32ebd65304e8 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§1. De opslag van aerosolen gebeurt beschermd van de zon en wordt niet blootgesteld aan temperaturen boven 50 °C.
```

### flemish-vlarem-ii-1995 p-9d19fa59be023eef7ca92174 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen of lokalen met permanente bezetting.
```

### flemish-vlarem-ii-1995 p-bb7fd8af0417ac58b3a1bc5a (context by lk-324c8a68-5284-43c8-874b-beb0507442c4)

```text
§3. De vloer van de opslagplaats is resistent voor de inhoud van de opgeslagen aerosolen en is zo aangelegd dat de stabiliteit van de opslag van de recipiënten verzekerd is. De vloer van de opslagplaats mag noch openingen, noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien. Deze voorschriften gelden eveneens binnen de zone afgebakend door de veiligheidsafstanden, vermeld in artikel 5.17.2.4.
```

### flemish-vlarem-ii-1995 p-a1642a97111fc44b1195a540 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 5.17.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cae31b858a531cfc312ddef3 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a977df353f32fb392cca35ec (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-vlarem-ii-1995 p-382c93e630ff33f217c011c0 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 5.17.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-a98b71a80a05bbbdf036b7f4 (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§5. De opslagplaats is ontoegankelijk voor onbevoegden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e2042a097737732c06c73415 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 5.17.2.5. (vanaf 2015-06-01)
Voor inrichtingen, waarvoor de opslag van aerosolen op 1 juni 2015 vergund was, gelden artikel 5.17.2.3, §3, en 5.17.2.4 vanaf 1 juni 2018.
```

### flemish-vlarem-ii-1995 p-09e0b96e0388221e54efb36e (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 5.17.2.6. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-ee8aba5c441d8fc671e6bfe0 (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 5.17.1.21. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-41d58a8b789f870c35028ca0 (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 259. (vanaf )
In artikel 5.17.1.16, §1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt de zin “Deze plaats of dit lokaal zijn voorzien van pictogrammen volgens het Algemeen Reglement voor de arbeidsbescherming die wijzen op het brandgevaar.” vervangen door de zin “Die plaats of dat lokaal is voorzien van reglementaire pictogrammen die wijzen op het brandgevaar.”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-950c195b0d9237e9a5be8319 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
ART. 260. (vanaf )
Vanaf 1 juni 2015 worden in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° het opschrift van afdeling 5.17.2 wordt vervangen door wat volgt:
“Afdeling 5.17.2. Opslagplaatsen voor aerosolen”;
2° artikel 5.17.2.1 tot en met 5.17.2.5 worden vervangen door wat volgt:
“Art. 5.17.2.1. §1. Deze afdeling is van toepassing op inrichtingen ingedeeld in rubriek 17.1.1 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0bbc5a54af37fc82c64a4410 (context by lk-324c8a68-5284-43c8-874b-beb0507442c4, lk-391ede92-3c5f-43a2-977c-06a3fb93cc54)

```text
§2. Voor de toepassing van deze afdeling worden de aerosolen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: aerosolen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: aerosolen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: aerosolen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde aerosolen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7310c407f712e18e2a564e24 (context by lk-324c8a68-5284-43c8-874b-beb0507442c4)

```text
Art. 5.17.2.2. §1. De opslag van aerosolen gebeurt beschermd van de zon en wordt niet blootgesteld aan temperaturen boven 50 °C.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f35bd20b1936180a1851a783 (cited by lk-324c8a68-5284-43c8-874b-beb0507442c4)

```text
§2. De opslagplaats mag niet ingericht zijn in een kelderverdieping, noch onder noch boven bewoonde lokalen of lokalen met permanente bezetting.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-069e45f81757a3a56b3b9d1c (context by lk-324c8a68-5284-43c8-874b-beb0507442c4)

```text
§3. De vloer van de opslagplaats is resistent voor de inhoud van de opgeslagen aerosolen en is zo aangelegd dat de stabiliteit van de opslag van de recipiënten verzekerd is. De vloer van de opslagplaats mag noch openingen, noch holten of geulen bevatten, tenzij voor de afvoer van hemelwater indien een hydraulisch bediend afvoerslot of gelijkwaardig materieel is voorzien. Deze voorschriften gelden eveneens binnen de zone afgebakend door de veiligheidsafstanden, vermeld in artikel 5.17.2.4.
```

### flemish-vlarem-ii-1995 p-32d1b431df1f0da22c14111f (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
ART. 4.1.7.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-9648e4f076aec008c66d34ab (cited by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
ART. 4.1.12.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-879662def1aa7a77cbb79392 (cited by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
§ 1. De exploitant voorziet in de nodige maatregelen om voorvallen en de gevolgen daarvan voor de mens en het leefmilieu te voorkomen of tot een minimum te beperken.
Dat houdt onder meer in dat de exploitant het volgende doet :
1° hij voorziet in de nodige maatregelen om te voorkomen dat accidenteel verspreide stoffen of verontreinigd bluswater rechtstreeks naar het grondwater, een openbare riolering, waterloop of om het even welke verzamelplaats van oppervlaktewateren worden afgevoerd;
2° hij voorziet in de nodige brandpreventiemaatregelen;
3° hij voorziet in de nodige detectie-, nood- en interventiemaatregelen.
De exploitant bepaalt de organisatie van de brandbestrijding, de brandbestrijdingsmiddelen en de capaciteit voor de opvang van verontreinigd bluswater volgens een code van goede praktijk en raadpleegt daarbij de bevoegde brandweer.
De brandbestrijdingsmiddelen moeten in een goede staat verkeren, beschermd zijn tegen vorst, doelmatig gesignaleerd, gemakkelijk bereikbaar en oordeelkundig verdeeld worden en ze moeten onmiddellijk kunnen functioneren.
```

### flemish-vlarem-ii-1995 p-fc6d92a2ddc00c23bc8ea71d (cited by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
§ 2. De exploitant kan te allen tijde aan de toezichthouders aantonen dat hij de nodige maatregelen heeft voorzien.
```

### flemish-vlarem-ii-1995 p-de097f91043df45d9feee1bd (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
ART. 4.1.12.3. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.12.2, § 2, verstrekt de exploitant bij een voorval zo spoedig mogelijk de volgende informatie aan de afdeling, bevoegd voor milieuhandhaving :
1° algemene gegevens over de exploitant;
2° tijdstip, aard, omstandigheden en oorzaken van het voorval;
3° betrokken producten;
4° beschikbare gegevens aan de hand waarvan de gevolgen van het voorval voor mens en milieu kunnen worden beoordeeld;
5° de getroffen maatregelen om het voorval te bedwingen en te beheersen.
De exploitant gebruikt daarvoor het formulier, vermeld in bijlage 4.1.12, of een andere informatiedrager die dezelfde informatie bevat.
Als uit nader onderzoek nieuwe gegevens naar voren komen die de verstrekte informatie of de daaruit getrokken conclusies wijzigen, werkt de exploitant die informatie bij en bezorgt hij ze aan de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-97ad954ef01bfd461d07cb05 (cited by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-159c6f8b2c506a1ff14ea4d7 (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-1b5dd071669e4dd3995b43c9 (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
ART. 37. (vanaf 2013-09-20)
In het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, worden de woorden « toezichthoudende ambtenaar » telkens vervangen door het woord « toezichthouder » en worden de woorden « toezichthoudende ambtenaren » telkens vervangen door het woord « toezichthouders ».
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-53e1efceac135aefdbca2e9f (cited by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
ART. 38. (vanaf 2013-09-20)
In artikel 1.1.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 januari 2013, worden de volgende wijzigingen aangebracht :
1° in « Definities algemeen » worden de volgende wijzigingen aangebracht :
a) de definities van « toezichthoudende overheid » en « verontreinigen » worden opgeheven;
b) in de definitie « nieuwe inrichting » wordt paragraaf 3 opgeheven;
2° tussen de subtitel « Definities bedrijfsinterne milieuzorg (artikelen 4.1.9.1. tot en met 4.1.9.3.1. van hoofdstuk 4.1.) » en de subtitel « Definities afvalstoffenverwerking (hoofdstuk 5.2) » wordt een nieuwe subtitel ingevoegd, die luidt als volgt :
« Definities risicobeheersing (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens. »;
3° in « Verbrandings- en meeverbrandingsinstallaties voor afvalstoffen » van « Definities afvalstoffenverwerking (hoofdstuk 5.2.) » worden de volgende wijzigingen aangebracht :
a) in de definitie « verbrandingsinstallatie » wordt de zin « Deze definitie omvat het terrein en de gehele verbrandingsinstallatie met inbegrip van alle verbrandingslijnen en de voorzieningen voor ontvangst, opslag en voorbehandeling ter plaatse van het afval, de systemen voor de toevoer van afval, brandstof en lucht, de stoomketel, de voorzieningen voor het behandelen van rookgassen, de voorzieningen voor de behandeling of opslag ter plaatse van residuen en afvalwater, de schoorsteen, alsook de apparatuur en de systemen voor de regeling van het verbrandingsproces en voor de registratie en bewaking van de verbrandingsomstandigheden; » opgeheven;
b) in de definitie « meeverbrandingsinstallatie » worden in de eerste zin achter het woord « verwijdering » de woorden « door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand » toegevoegd en worden de zinnen « Deze definitie omvat het terrein en de gehele installatie met inbegrip van alle meeverbrandingslijnen en de voorzieningen voor ontvangst, opslag en voorbehandeling ter plaatse van het afval, de systemen voor de toevoer van afval, brandstof en lucht, de stoomketel, de voorzieningen voor het behandelen van rookgassen, de voorzieningen voor de behandeling of opslag ter plaatse van residuen en afvalwater, de schoorsteen, alsmede de apparatuur en de systemen voor de regeling van het verbrandingsproces en voor de registratie en bewaking van de verbrandingsomstandigheden. Indien meeverbranding zodanig plaatsvindt dat de installatie niet in hoofdzaak voor de opwekking van energie of de fabricage van materiële producten maar wel voor thermische behandeling van afval bestemd is, wordt de installatie beschouwd als een verbrandingsinstallatie; » opgeheven;
c) de definities van « emissie » en « emissiegrenswaarde » worden opgeheven;
4° in « Verbrandings- en meeverbrandingsinstallaties voor biomassa-afval » van « Definities afvalstoffenverwerking (hoofdstuk 5.2.) » worden de volgende wijzigingen aangebracht :
a) de definitie « biomassa » wordt vervangen door wat volgt :
« « biomassa » :
producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval; »;
b) de definitie « biomassa-afval » wordt vervangen door wat volgt :
« « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-d7be52a55217258785046c9a (context by lk-39f0b999-7cf9-497e-869b-12b17770078d)

```text
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval; »;
5° de subtitel « Definities bestrijdingsmiddelen » wordt vervangen door wat volgt :
« Definities pesticiden (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen. »;
6° aan « Definities dieren/opslag mest (hoofdstukken 5.9. en 5.28.) » wordt de volgende definitie toegevoegd :
« « pluimvee » : kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet; »;
7° in « Definities emissiejaarverslag » worden de woorden « en bijlage 4.1.8 » opgeheven;
8° « Definities geïntegreerde preventie en bestrijding van verontreiniging (delen 3, 4 en 5), die bestaat uit de definitie « stof » tot en met de definitie « milieukwaliteitsnorm », wordt opgeheven;
```

