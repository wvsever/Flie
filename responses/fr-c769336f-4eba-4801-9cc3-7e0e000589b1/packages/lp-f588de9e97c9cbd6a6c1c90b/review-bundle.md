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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 }
]
```

## lk-a540a991-9766-44b2-b878-8815f76c6342

- inputSha256: `d23d0d6c1381cbc5c35f6d61a5fe2a0ca9b41fa66f66b9e9fadd5456a3c865ff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7381abcb682cd388c348ec47 (context), flemish-vlarem-ii-1995/p-7d06dd26fbb65b7964bf56f8 (cited), flemish-vlarem-ii-1995/p-292b8c8bc6effe3f6e6bd3ef (cited), flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a540a991-9766-44b2-b878-8815f76c6342","kind":"obligation","title":"Boreholes taken out of service (VLAREM II art. 5.55.1.3 §§ 1-2, wording from 26 November 2022): when the operator takes a borehole or its installation out of service, the exposed aquifer is sealed with impermeable material (swelling clay, cement); a borehole taken out of service that is a potential danger to groundwater quality must be filled in accordance with the code of good practice in annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d06dd26fbb65b7964bf56f8","versionStart":"2022-11-26","quote":"Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-292b8c8bc6effe3f6e6bd3ef","versionStart":"2022-11-26","quote":"De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."}],"actor":{"text":"The operator of a borehole within chapter 5.55 (rubric 55, drilling).","evidenceIds":["e1","e2"]},"action":{"text":"Seal the exposure of the aquifer with an impermeable material such as swelling clay or cement when taking the borehole, its installation or a part out of service; fill the borehole or part of it according to the code of good practice for drilling, exploiting and closing groundwater wells (annex 5.53.1) when it is a potential danger to groundwater quality.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The filling duty of § 2 applies where the borehole or part of it is a potential danger to groundwater quality.","evidenceIds":["e2"]}],"limitations":["Paragraph 1 is a context passage outside the assigned batch (p-7d06dd26fbb65b7964bf56f8); § 3 (two days' advance notice of constructing or filling a boring subject to permit or notification) is noted in the proposition on art. 5.53.5.2.","Annex 5.53.1 (code of good practice) was not read; who decides whether a borehole is a 'potential danger' is not stated.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-a8c8df04-c544-4536-b622-fb73530bb751

- inputSha256: `4f89f582e3f9e551fb398790e1a24eb0ffdf2820894f271860f090756638da1d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3de926d61478449a41b51358 (context), flemish-vlarem-ii-1995/p-86f05fd85bb4b4746c75ab22 (cited), flemish-vlarem-ii-1995/p-fb8d26f088b3266f9cf00d1b (cited), flemish-vlarem-ii-1995/p-9754b1bf44fd01587c929551 (cited), flemish-vlarem-ii-1995/p-2acf5a1fd124bf2b1d43b329 (cited), flemish-vlarem-ii-1995/p-27d9c78135abda8c71f50e86 (cited), flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8c8df04-c544-4536-b622-fb73530bb751","kind":"threshold","title":"Required bund capacity for stores of dangerous liquids (VLAREM II art. 5.17.4.3.7): inside a water catchment area or protection zone, the bund holds the total capacity of all tanks or containers in it; outside, for fixed tanks, the largest of the largest tank plus 25% of the others or half the total for group 1, GHS01 or acutely toxic category 1-2 liquids, the total for group 1 liquids in above-ground rooms and cellars, and the largest tank for other dangerous liquids (double-walled tanks with permanent leak detection not counted); outside protected zones, for portable containers, at least 10% of the total for group 2 and 3 liquids and 25% for group 1 liquids (10% with a fire-extinguishing installation agreed with the fire service), and in every case at least the largest container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86f05fd85bb4b4746c75ab22","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb8d26f088b3266f9cf00d1b","versionStart":"2015-06-01","quote":"§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"(dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"a) het waterinhoudsvermogen van de grootste houder, vermeerderd met 25 % van het totale waterinhoudsvermogen van de andere in de inkuiping geplaatste houders;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"b) de helft van het totale waterinhoudsvermogen van de erin geplaatste houders;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"2° voor de opslag van gevaarlijke vloeistoffen van groep 1 in bovengrondse lokalen en kelders: het totale waterinhoudsvermogen van alle erin geplaatste houders;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"3° voor de opslag van de overige gevaarlijke vloeistoffen: het waterinhoudsvermogen van de grootste houder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"Bij opslag binnen één inkuiping van diverse producten, die worden gekenmerkt door verschillende gevarenpictogrammen, worden de strengste voorschriften nageleefd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 2 en groep 3, in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2acf5a1fd124bf2b1d43b329","versionStart":"2015-06-01","quote":"In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"§4. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten moet de capaciteit van de inkuiping 25 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten bedragen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27d9c78135abda8c71f50e86","versionStart":"2015-06-01","quote":"De capaciteit mag tot 10% worden teruggebracht indien, in overleg met de bevoegde brandweer, een aangepaste brandblusinstallatie is aangebracht."},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9754b1bf44fd01587c929551","versionStart":"2015-06-01","quote":"1° voor de opslag van gevaarlijke vloeistoffen van groep 1,ontploffingsgevaarlijke vloeistoffen gekenmerkt door gevarenpictogram GHS01 of acuut toxische vloeistoffen van gevarencategorie 1 en 2, de grootste van de volgende waarden:"}],"actor":{"text":"The operator of a store of dangerous liquids in fixed tanks or portable containers with a bund (subsection 5.17.4.3).","evidenceIds":["e1","e2"]},"action":{"text":"Provides a bund with at least the minimum capacity for the location, the liquid group and the type of container.","evidenceIds":["e2","e4","e9","e11"]},"conditions":[{"text":"Inside a water catchment area or protection zone: total capacity of all tanks or containers in the bund.","evidenceIds":["e2"]},{"text":"Outside, fixed tanks, group 1, GHS01 or acutely toxic (category 1-2) liquids: the larger of the largest tank plus 25% of the others, or half the total; group 1 liquids in above-ground rooms and cellars: the total; other dangerous liquids: the largest tank.","evidenceIds":["e14","e4","e5","e6","e7","e13"]},{"text":"With different hazard pictograms in one bund, the strictest rule applies.","evidenceIds":["e8"]},{"text":"Outside protected zones, portable containers: group 2 and 3 liquids at least 10% of the total; group 1 liquids 25%; always at least the largest container.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Double-walled tanks with a permanent leak-detection system are not counted for fixed-tank bunds outside protected zones.","evidenceIds":["e3"]},{"text":"For group 1 liquids in portable containers the 25% may be reduced to 10% with a suitable fire-extinguishing installation agreed with the competent fire service.","evidenceIds":["e12"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"100% in protected zones; 25%/50%/100%/largest tank for fixed tanks by group; 10% (group 2-3) or 25% (group 1, reducible to 10%) for portable containers, never below the largest container.","evidenceIds":["e2","e4","e5","e6","e7","e9","e11","e12"]}],"limitations":["Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995). Assigned passages p-27d9c78135abda8c71f50e86, p-2acf5a1fd124bf2b1d43b329, p-86f05fd85bb4b4746c75ab22; context passages p-9754b1bf44fd01587c929551, p-e8ce2e1eb0d0e72cd9d78dae, p-fb8d26f088b3266f9cf00d1b.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.3.7 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read. Art. 1.1.2 is the one cited article with later versions: see the limitation on the liquid groups.","Parallel rule for rubric 6.4 liquid fuels: lk-318f3654-b53f-4e72-a4b7-08db1be633d3 (P1-077, art. 5.6.1.3.7), which differs (largest tank for fixed tanks; 10% for mobile containers; a raised edge for viscous products); not a duplicate.","Art. 5.17.4.3.7 §§ 1-2 are context passages (p-fb8d26f088b3266f9cf00d1b, p-9754b1bf44fd01587c929551). Whether this article (in subsection 5.17.4.3, above-ground tanks) also governs drums and IBCs on a construction site depends on the classification of the store and was not determined.","The liquid groups come from the definitions of art. 1.1.2 (passage p-7fe55cd0474f3b2d6fe48c65 of the version from 12 December 2026, flemish-vlarem-ii-art-1-1-2-2026-12-12): group 1 is flammable liquids of CLP hazard categories 1-3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02 and liquid fuels and petroleum products marked with GHS02, in both cases with a flash point of 55 °C or more (diesel and heating oil normally, but the classification follows the product's label and safety data sheet); group 3 is other liquids with at least one hazard pictogram. The follow-up of 10 December 2026 compared the saved versions of art. 1.1.2 for 11 December 2026 only and from 12 December 2026 word for word with the version from 3 November 2026: they change only the air-quality definitions (chapter 2.5), the fugitive VOC definitions (section 4.4.6) and a typo, and leave the liquid-group and gas definitions unchanged.","Example, to be verified before use: four 200 l drums of a group 2 or 3 liquid outside a protection zone need a bund of at least 200 l (10% of 800 l is less than the largest drum).","For Flie: a depot or site fuel store could show the computed minimum bund capacity as advice from the volumes the office enters; Flie must not state that a bund complies and must show 'unknown' where the zone or group is not entered.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-ad1da95c-d086-4492-958d-51de25b03c55

- inputSha256: `3598b5b6a258827766b0a13efa5ad37d3180dde147a6a42bfb7b6c2c5e56ec51`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a164c902688faf863460fbe (context), flemish-vlarem-ii-1995/p-e59bad1c306804b54e0ec6f5 (cited), flemish-vlarem-ii-1995/p-4fc81f566b924ab45420b66d (context), flemish-vlarem-ii-1995/p-45b46d5a85ac988b6f72dd25 (context), flemish-vlarem-ii-1995/p-2c3d182c7d48797db010244a (cited), flemish-vlarem-ii-1995/p-a6e75c48388c77d26a7cede4 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (context), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (cited), flemish-vlarem-ii-1995/p-ab56b748e24d114362314115 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad1da95c-d086-4492-958d-51de25b03c55","kind":"prohibition","title":"VLAREM II art. 5.19.1.3: classified woodworking installations (rubric 19) may not carry out rest-disturbing work from 19:00 to 07:00 or on Sundays and public holidays unless the environmental permit states otherwise; woodworking tied to the construction or demolition works themselves is not classified in rubric 19","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e59bad1c306804b54e0ec6f5","versionStart":"2017-02-23","quote":"Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden gedurende de periode vanaf 19 uur tot 7 uur, alsook op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2c3d182c7d48797db010244a","versionStart":"2012-03-31","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:\n1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3"}],"actor":{"text":"Operator of an installation classified in rubric 19 (wood), for example a company joinery or carpentry workshop at its own premises.","evidenceIds":["e2","e4"]},"action":{"text":"Do not carry out rest-disturbing work during the protected hours, without prejudice to the general noise rules of chapter 4.5.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in rubric 19; for mechanical woodworking (rubric 19.3) the classification starts at 5 kW installed total motive power.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The environmental permit of the installation may state otherwise.","evidenceIds":["e1"]},{"text":"Processing wood tied to carrying out the construction or demolition works themselves is not classified in rubric 19, so this section does not reach it through rubric 19.","evidenceIds":["e3"]}],"timing":[{"text":"Prohibited from 19:00 to 07:00 and all day on Sundays and public holidays.","evidenceIds":["e1"]}],"quantities":[{"text":"Rubric 19.3 class 3 band: 5 kW to 200 kW fully in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The rubric rows are quoted from the classification list (annex 1) as extracted; the index labels these passages mechanically as 'Art. 5.59.1.2'. The annex version shown in the archive and whether rubric 19.3 has other bands or later amendments were not verified beyond the quoted lines.","Chapter 5bis.19.8 (integral environmental conditions for standard woodworking companies) was checked at review: the Codex table of contents lists its articles with a version from 1 October 2019, and the saved text of those article versions is only '...', so the copy holds no conditions there that would replace chapter 5.19. Municipal police regulations and the chapter 4.5 noise standards may add further limits. Rubric 19.3, 2° (class 2 above 200 kW in an industrial area, above 100 kW elsewhere) was read and is not quoted.","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 19 exception or rubric 19.3 quoted in e3 and e4: it changes column 6 codes of 19.1, 19.2, 19.4, 4°, 19.5 and 19.9 and repeals 19.4, 3° and 19.7 (art. 41, 106° to 112°), which the archived annex version from 3 November 2026 already shows. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07

- inputSha256: `d725c01ca42de0a8458dfa4875d320db991b330c954a29aa4c6c9ba939b190a1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-74a5f7c63978ac49c1dd2210 (context), flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (cited), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07","kind":"obligation","title":"VLAREM II art. 4.1.4.2 (version from 23 February 2017): the operator keeps the data of the measurement and registration duties imposed by VLAREM II or the environmental permit, including registers and balances, available to the inspector and retains them for at least 5 years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation or activity.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the data of imposed measurement and registration duties, including registers and balances, available to the inspector and retains them.","evidenceIds":["e1"]},"timing":[{"text":"Retention for at least 5 years.","evidenceIds":["e1"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-6ed2c2c1a5ff86665f3982d6; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.4.2 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.4.2 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.4.2 or art. 3.1.1. The industrial-emissions decree adds to art. 4.1.5.1 § 1 that monitoring results are recorded, processed and presented so that the authority can easily check compliance with the permit conditions (art. 12), and its art. 70 replaces art. 2.3.1.3 of title III of VLAREM (yearly reporting of monitoring results by IPPC installations through the annual report), which art. 29 of the chemical waste-gas decree had inserted from 5 December 2025; both wordings open with 'Met behoud van de toepassing van artikel 4.1.4.2 van titel II van het VLAREM'. None of this changes the five-year retention quoted here. The version from 23 February 2017 of art. 4.1.4.2 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 195 (p-83692031141378c8ce1547ca) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit', and states that the article was inserted by the decree of 26 June 1996 and amended by the decree of 7 June 2013; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. Those earlier decrees are not archived, so the rest of the wording still rests on Codex.","The 5 years are a minimum; sector chapters or the permit may set other periods (for example art. 5.2.1.8 § 3 for waste installations: for the whole period of operation). The start of the period is not stated in the passage.","For Flie: if Flie ever holds such registers (for example a waste or fuel register for the company's yard), retention must not delete them before 5 years; an erasure rule must respect this minimum. This is not personal data retention; any personal data in such a register still needs its own basis.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7

- inputSha256: `8ede022937546ef7e8416d2ee465028805ad1c2efa5d59a5c3870d2b07815643`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-de097f91043df45d9feee1bd (context), flemish-vlarem-ii-1995/p-6937b77f7161c1fc4e674c44 (cited), flemish-vlarem-ii-1995/p-fdabaaee85bfd7b510c24669 (cited), flemish-vlarem-ii-1995/p-6b1a3007808b00a8ed942f4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7","kind":"obligation","title":"VLAREM II arts. 4.1.12.4 and 4.1.12.5, after an incident: the operator takes the necessary clean-up and environmental restoration measures, depending on the immediate or later consequences and in accordance with the applicable rules, and the measures needed to prevent a recurrence; for both it informs the division responsible for environmental enforcement of the planned measures and of their implementation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6937b77f7161c1fc4e674c44","versionStart":"2013-09-20","quote":"Na een voorval treft de exploitant, afhankelijk van de gevolgen die hetzij onmiddellijk hetzij na verloop van tijd kunnen optreden en overeenkomstig de toepasselijke reglementering, de nodige maatregelen voor de schoonmaak en voor het herstel van het leefmilieu."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6937b77f7161c1fc4e674c44","versionStart":"2013-09-20","quote":"De exploitant informeert de afdeling, bevoegd voor milieuhandhaving over de geplande maatregelen en brengt de afdeling op de hoogte van de uitvoering daarvan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fdabaaee85bfd7b510c24669","versionStart":"2013-09-20","quote":"Na een voorval treft de exploitant de nodige maatregelen om herhaling van het voorval te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fdabaaee85bfd7b510c24669","versionStart":"2013-09-20","quote":"De exploitant informeert de afdeling, bevoegd voor milieuhandhaving over de geplande maatregelen en brengt de afdeling op de hoogte van de uitvoering daarvan."}],"actor":{"text":"The operator of a classified installation in Flanders after an incident.","evidenceIds":["e1","e3"]},"action":{"text":"Takes clean-up and environmental restoration measures and measures to prevent recurrence, and informs the environmental enforcement division of the planned measures and their implementation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Clean-up and restoration depend on the immediate or later consequences and follow the applicable regulations.","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-6937b77f7161c1fc4e674c44, p-fdabaaee85bfd7b510c24669.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 4.1.12.4 and 4.1.12.5, both from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","No deadline is set in these articles; soil remediation duties under the soil decree were not read.","For Flie: the incident record can carry two follow-up lists (clean-up, prevention) with planned and done dates and a 'division informed' mark entered by the office.","'Voorval' (incident) is defined in art. 1.1.2 (passage p-bf3d8ace1b546264e57250e5, cited in lk-39f0b999 and lk-960153d5): an event such as a fire, explosion or accidental emission caused by uncontrolled developments during operation.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-aeb558b1-6d36-415d-b6ad-b5f35307fd64

- inputSha256: `3e5c0e84a6162519899ea1cc74394df1c0377e2540266448c39c480ecb92a715`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e8daba4a704169deaeb5b19 (context), flemish-vlarem-ii-1995/p-103af03dc7b4ab3c5f8b12b5 (cited), flemish-vlarem-ii-1995/p-f3e18bb2072c720a89cd0738 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aeb558b1-6d36-415d-b6ad-b5f35307fd64","kind":"obligation","title":"Definitive decommissioning of a groundwater extraction (VLAREM II art. 4.1.5.4, wording from 24 June 2021): when an installation for extracting or artificially recharging groundwater, or part of it, is definitively taken out of use, the operator must report it within three months, whatever the class of the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-103af03dc7b4ab3c5f8b12b5","versionStart":"2021-06-24","quote":"Als een inrichting die bestemd is voor het winnen of het kunstmatig aanvullen van grondwater, of een gedeelte ervan, definitief buiten gebruik wordt gesteld, is de exploitant verplicht dat binnen een termijn van drie maanden te melden aan De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, ongeacht de klasse waarin de inrichting is ingedeeld. De voormelde afdeling bezorgt onverwijld een kopie van die melding aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014."}],"actor":{"text":"The operator ('exploitant') of an installation for extracting or artificially recharging groundwater.","evidenceIds":["e1"]},"action":{"text":"Report the definitive taking out of use of the installation or part of it; the receiving entity forwards a copy without delay to the competent authority under article 15 of the decree of 25 April 2014 on the environmental permit.","evidenceIds":["e1"]},"conditions":[{"text":"The installation or part of it is definitively taken out of use; the duty applies regardless of the class in which the installation is classified.","evidenceIds":["e1"]}],"timing":[{"text":"Within three months of the definitive taking out of use.","evidenceIds":["e1"]}],"limitations":["The archived text names as recipient 'De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht' (the entity competent for air), which looks like an amendment drafting error; the correct recipient (probably the entity competent for groundwater) must be checked in the official consolidated text.","The list of infringements in annex 1, art. 12 of the Flemish Government decree of 23 May 2025 on environmental enforcement (version from 3 November 2026, passage p-ebe74952adfbc4561d38629c of flemish-environmental-enforcement-government-decree-2025-05-23) restates art. 4.1.5.4 with the recipient 'de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering'; that list is not the article itself, so the recipient still has to be checked in the official text.","Whether temporary construction dewatering that simply ends counts as a 'definitive' decommissioning for this article was not verified; the filling of boreholes is covered separately in art. 5.55.1.3.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-aebea175-fa1f-46ee-bc35-5f41808efd92

- inputSha256: `4b0bb68fe75f911499567283a10cdd09cfb77cdef209889ceadb4e0559c38944`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f1cbfa6394d242593c42f759 (context), flemish-vlarem-ii-1995/p-166c9b961ba257811e573b14 (cited), flemish-vlarem-ii-1995/p-f06e35b4504e7e1307015f69 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aebea175-fa1f-46ee-bc35-5f41808efd92","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter II, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure silo safety for operators and vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-166c9b961ba257811e573b14","versionStart":"2019-10-01","quote":"Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e4","e6","e8"]},"action":{"text":"Build the silo so that risks to operators and third parties are prevented, with a top railing where needed and impact protection against passing vehicles at vulnerable points.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Top railing only where needed.","evidenceIds":["e1"]},{"text":"Applies without prejudice to the general labour-protection regulation.","evidenceIds":["e3"]},{"text":"Art. 5.28.2.3, § 2, d) itself also requires a slurry store to be built so that risks to operating persons and third parties are avoided, with mixing openings and manholes covered by a sturdy lid.","evidenceIds":["e9"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e10"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The reference to the Algemeen reglement voor de arbeidsbescherming is historical; much of it has been replaced by the Codex over het welzijn op het werk.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-af021c3a-98ca-4855-9ed0-f06dc7252d23

- inputSha256: `a93c924caae30f35a96eb205822a808890001c943e08be2f6e7bd576d55cc490`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b67e08f980da06907f2109f7 (context), flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (cited), flemish-vlarem-ii-1995/p-2503894e3898e48b4f663c7d (cited), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (cited), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af021c3a-98ca-4855-9ed0-f06dc7252d23","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure cellar walls, finishing and pipe penetrations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9cffd465bfceeb4e3e3db94","versionStart":"2019-10-01","quote":"ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2503894e3898e48b4f663c7d","versionStart":"2019-10-01","quote":"De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c3e08af0a2cc7b4008aedf3","versionStart":"2019-10-01","quote":"In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"geen lekken kunnen optreden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e9","e11","e13"]},"action":{"text":"Build the walls to resist soil and manure pressure without cracks allowing infiltration, using one of the listed masonry or reinforced-concrete options, seal the slab-wall joint, render masonry on both sides to be manure-tight, and make pipe penetrations leak-free.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Wall thickness depends on the material and on the depth of the cellar.","evidenceIds":["e2"]}],"exceptions":[{"text":"Other materials and designs are possible if an expert study demonstrates their soundness.","evidenceIds":["e8"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"quantities":[{"text":"Concrete block masonry: minimum 19 cm above 80 cm depth and 29 cm above 120 cm depth.","evidenceIds":["e2"]},{"text":"Reinforced concrete walls: minimum 10 cm.","evidenceIds":["e3"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Brick and sand-lime masonry options, exposure classes 5b/5c and acid-resistant coating for closed stores are in the same passage but summarised only.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-af3a4591-80ce-448e-a993-7d413b2634f1

- inputSha256: `037d6d05468fa8e0b0c3d9d9446b523abdbcd25997cc223e07acb88584443c9b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-495056c89be37053114ea341 (context), flemish-vlarem-ii-1995/p-3527c6381cada72deb9a4db9 (cited), flemish-vlarem-ii-1995/p-5c4900c5dfba2e50eeca4794 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af3a4591-80ce-448e-a993-7d413b2634f1","kind":"exception","title":"Re-drilling groundwater wells (VLAREM II art. 5.53.2.3): re-drilling a groundwater extraction well is allowed if the new well is built under the conditions of the permit granted, the total permitted flow is not affected, no other aquifer is drilled into, the new well lies less than 10 m from the well it replaces and on the cadastral plots named in the permit decision, and the old unused well is either covered and filled under art. 5.53.5.1 or fitted out and used as an observation well","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"Het herboren van grondwaterwinningsputten is toegelaten mits:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"1° deze worden aangelegd volgens de voorwaarden bepaald in de verleende vergunning;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"2° dit geen weerslag heeft op het totaal vergunde debiet;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"3° geen andere watervoerende laag wordt aangeboord;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"4° de nieuwe grondwaterwinningsputten gelegen zijn op een afstand van minder dan 10 meter van de te vervangen grondwaterwinningsputten en op de kadastrale percelen, opgenomen in het vergunningsbesluit;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3527c6381cada72deb9a4db9","versionStart":"2014-10-04","quote":"5° de oude niet-gebruikte putten ofwel worden afgedekt en opgevuld volgens de bepalingen van artikel 5.53.5.1, ofwel worden ingericht en gebruikt als peilput."}],"actor":{"text":"The operator of a permitted groundwater extraction (and, in practice, the drilling contractor working for it).","evidenceIds":["e1","e2"]},"action":{"text":"May re-drill a groundwater extraction well under the existing permit.","evidenceIds":["e1"]},"conditions":[{"text":"The new well is built according to the conditions of the permit granted.","evidenceIds":["e2"]},{"text":"The total permitted flow is not affected.","evidenceIds":["e3"]},{"text":"No other aquifer is drilled into.","evidenceIds":["e4"]},{"text":"The new well lies less than 10 m from the well it replaces and on the cadastral plots listed in the permit decision.","evidenceIds":["e5"]},{"text":"The old unused well is either covered and filled under art. 5.53.5.1 or fitted out and used as an observation well.","evidenceIds":["e6"]}],"quantities":[{"text":"Less than 10 metres from the replaced well.","evidenceIds":["e5"]}],"limitations":["Research package rq-ce591ccd4316c51e9150f670c50c82c0 (flemish-vlarem-ii-1995). Assigned passages p-3527c6381cada72deb9a4db9.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 5.53.2.3 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","Scope: chapter 5.53 applies to the installations of rubric 53 of the classification list (art. 5.53.1.1 § 1, version from 26 November 2022, passage p-c72543cbe603ddb9a990141e); § 2 of that article is '...' in Codex, so possible exclusions are unknown. Whether section 5.53.2 is meant for temporary construction dewatering under subrubric 53.2, which has its own subsection 5.53.6.1, was not resolved.","Closing the old well: art. 5.53.5.1 § 1 (current version from 6 October 2024, passages p-a37693d879125ce572552bf9, p-846bb2ff64bc429ad8f7c223) requires a temporarily or permanently abandoned groundwater extraction to be taken out of service under the code of good practice for drilling, operating and closing wells in annex 5.53.1; § 2 is '...' (p-d39c921b1966fad187a5c447). The wording 'covered and filled' in art. 5.53.2.3, 5° dates from 2014 and refers to art. 5.53.5.1, whose current text speaks of taking out of service under the code.","Annex 5.53.1 (code of good practice for drilling, operating and closing groundwater wells) is archived since round 3 (10 December 2026) as its Official Gazette publication of 27 January 2009, annex 5 to the Flemish government decree of 19 September 2008: flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-1 (printed pages 4724 to 4736) and flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-2 (printed pages 4737 to 4778). Both are scanned images without a text layer: the index holds only page-level passages, nothing can be searched, and nothing is quoted here until a transcription exists. Read as images, its contents list (printed pages 4724 and 4725) has chapter 1 on drilling and operating wells and chapter 2 'Verlaten grondwaterwinningen', with who may fill abandoned wells (2.3), filling and finishing permanently abandoned cased and dug wells (4.2), temporarily abandoned wells (4.3) and re-use as an observation well (5); the technical requirements themselves were not transcribed. The copy is the 2009 text without later amendments. Those of 25 July 2009, 4 October 2014, 23 February 2017 and 1 October 2019 are known only from Codex's note in flemish-vlarem-ii-1995 (passages p-c887dee5735b115249c84479 to p-8d5af81093c30c63f5356ff6); the note names them as the decrees of 24 April 2009 (Gazette 15 July 2009, arts. 34 to 48), 16 May 2014 (art. 568), 10 February 2017 (art. 64) and 3 May 2019 (art. 209). According to that note, whose sentence is complete in the archive (corrected by Fable on 10 December 2026: the earlier text said it broke off), the 2019 amendment replaces, in point 2.3 of chapter 2, the two sentences saying that the law has no provisions on this and advising a specialised firm with a rule that abandoned groundwater extractions may from 1 January 2015 only be filled by a drilling company recognised under VLAREL for the discipline concerned (VLAREL art. 6, 7°, a)), if that activity is not excluded from the scope of such a drilling company. The amending decrees themselves were not read.","Water-catchment protection: under art. 3, 7° of the Flemish Executive decree of 27 March 1985 on activities in water-catchment areas and protection zones (flemish-water-catchment-activities-decree-1985, passage p-cffc124eaa6637b16eef6c5a), drilling, excavations and digging works more than 2.50 m below ground level are prohibited in protection zones type II, observation wells excepted. Whether that ban reaches a re-drilling covered by a permit was not established; Codex gives no dates for that article version.","The parenthetical in the actor about the drilling contractor is an interpretation, not stated in the passage; the provision speaks only of the re-drilling being allowed.","For Flie: a well-drilling or groundwater company could keep the permit reference, plot and distance to the replaced well on the work order; Flie must not decide that the conditions are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b0457a31-1546-4395-9b54-bfe2aa08497f

- inputSha256: `bea3b04df05a231b82da220ee63c93603ad6a3456e1361ee458409c007a49bb2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-0bf3607738fe4984153fafef (cited), flemish-vlarem-ii-1995/p-22135b35a1b520c65918ddbf (context), flemish-vlarem-ii-1995/p-cf07eeeec4bfe8f8acb5bee5 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (cited), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0457a31-1546-4395-9b54-bfe2aa08497f","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 17.4 (version from 3 November 2026): a store of dangerous liquids and solids in packagings of at most 30 litres or 30 kilograms (excluding rubric 48 stores and GHS01 explosive products) is class 3 when the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4dbfe22fa7a2198b2b48bf1","versionStart":"2026-11-03","quote":"17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3"}],"actor":{"text":"A contractor keeping small packagings of hazardous products (paints, solvents, sealants, mortars or cleaning products with a hazard pictogram) in a store or site container.","evidenceIds":["e2","e3"]},"action":{"text":"Classifies the store as class 3 under rubric 17.4 when all products are in packagings of at most 30 l or 30 kg and the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l.","evidenceIds":["e3"]},"conditions":[{"text":"Only products carrying at least one GHS01-GHS09 hazard pictogram on the label or in section 2 of the safety data sheet count.","evidenceIds":["e2"]},{"text":"Packagings hold at most 30 litres or 30 kilograms; maximum storage between 50 kg/l and 5000 kg/l.","evidenceIds":["e3"]}],"exceptions":[{"text":"Stores listed in rubric 48 and products with GHS01 (explosive) are excluded from rubric 17.4.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"30 l or 30 kg per packaging; 50 and 5000 kg or l in total.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Larger stores or larger packagings fall under rubric 17.3 by hazard pictogram (thresholds in neighbouring rows, read but only the diesel row claimed). Whether a temporary site container on a building site is a classified store was not addressed here.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-7381abcb682cd388c348ec47 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
ART. 5.55.1.3. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-7d06dd26fbb65b7964bf56f8 (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 1. Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen.
```

### flemish-vlarem-ii-1995 p-292b8c8bc6effe3f6e6bd3ef (cited by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 2. De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-a540a991-9766-44b2-b878-8815f76c6342)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-3de926d61478449a41b51358 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§6. Als de inkuiping breder is dan 30 m worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 m om een reddingsladder of -trap te bereiken.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-86f05fd85bb4b4746c75ab22 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
ART. 5.17.4.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-fb8d26f088b3266f9cf00d1b (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§1. Voor opslagplaatsen in vaste houders of verplaatsbare recipiënten gelegen binnen een waterwingebied of beschermingszone, is de minimale capaciteit van de inkuiping gelijk aan het totale waterinhoudsvermogen van alle erin geplaatste houders of recipiënten.
```

### flemish-vlarem-ii-1995 p-9754b1bf44fd01587c929551 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§2. Voor opslagplaatsen in vaste houders, gelegen buiten een waterwingebied of beschermingszone wordt de minimale capaciteit van de inkuiping als volgt bepaald (dubbelwandige houders uitgerust met een permanent lekdetectiesysteem hoeven niet in rekening te worden gebracht):<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° voor de opslag van gevaarlijke vloeistoffen van groep 1,ontploffingsgevaarlijke vloeistoffen gekenmerkt door gevarenpictogram GHS01 of acuut toxische vloeistoffen van gevarencategorie 1 en 2, de grootste van de volgende waarden:
a) het waterinhoudsvermogen van de grootste houder, vermeerderd met 25 % van het totale waterinhoudsvermogen van de andere in de inkuiping geplaatste houders;
b) de helft van het totale waterinhoudsvermogen van de erin geplaatste houders;
2° voor de opslag van gevaarlijke vloeistoffen van groep 1 in bovengrondse lokalen en kelders: het totale waterinhoudsvermogen van alle erin geplaatste houders;
3° voor de opslag van de overige gevaarlijke vloeistoffen: het waterinhoudsvermogen van de grootste houder.
Bij opslag binnen één inkuiping van diverse producten, die worden gekenmerkt door verschillende gevarenpictogrammen, worden de strengste voorschriften nageleefd.
```

### flemish-vlarem-ii-1995 p-2acf5a1fd124bf2b1d43b329 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 2 en groep 3, in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-27d9c78135abda8c71f50e86 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
§4. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten moet de capaciteit van de inkuiping 25 % van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten bedragen. De capaciteit mag tot 10% worden teruggebracht indien, in overleg met de bevoegde brandweer, een aangepaste brandblusinstallatie is aangebracht. In ieder geval dient de capaciteit van de inkuiping minstens gelijk te zijn aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-a8c8df04-c544-4536-b622-fb73530bb751)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-a8c8df04-c544-4536-b622-fb73530bb751)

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

### flemish-vlarem-ii-1995 p-5a164c902688faf863460fbe (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 2. De in § 1 vermelde verbodsbepaling is niet van toepassing op bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-e59bad1c306804b54e0ec6f5 (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.1.3. (vanaf 2017-02-23)
Onverminderd de bepalingen van hoofdstuk 4.5. zijn rustverstorende werkzaamheden verboden gedurende de periode vanaf 19 uur tot 7 uur, alsook op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-4fc81f566b924ab45420b66d (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-45b46d5a85ac988b6f72dd25 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
ART. 5.19.1.1. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-2c3d182c7d48797db010244a (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19.
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55, lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° | meer dan 2 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.2. | turfwinning met een terreinoppervlakte van:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | 1 | N,M,O,W | N
2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (cited by lk-ad1da95c-d086-4492-958d-51de25b03c55, lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° overige ertsen | 1 | N | A | M2 | O
Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)
19. | hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten): Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
19.1. | andere fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout en dergelijke, dan de fabrieken, vermeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.2. | vervaardiging van houtvezelplaten en andere platen, hoofdzakelijk samengesteld uit hout en dergelijke, gefabriceerd volgens een nat procedé met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-1995 p-ab56b748e24d114362314115 (context by lk-ad1da95c-d086-4492-958d-51de25b03c55)

```text
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
19.4. | inrichtingen voor het chemisch behandelen van hout en soortgelijke producten:
1° | installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximaal 25 ton met: producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad, toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend | 3 | | | | O
2° | andere installaties voor houtverduurzaming | 2 | | | | A
3° | [...]
4° | de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken (Er kan overlapping zijn met een of meer rubrieken van rubriek 19.) | 1 | M,X | A | M1 | B,S
19.5. | droogovens voor hout en dergelijke, met een elektrisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 75 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | meer dan 75 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | meer dan 200 kW | 1 | | B | M2
19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
1° | als de inrichting volledig is gelegen in een industriegebied:
a) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3
b) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3
c) | meer dan 400 m3 in een lokaal | 2 | T
d) | meer dan 1600 m3 in openlucht | 2 | T
2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:
a) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3
```

### flemish-vlarem-ii-1995 p-74a5f7c63978ac49c1dd2210 (context by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
§ 2. Deze voorzieningen en hun toegangswegen zijn steeds gemakkelijk en veilig toegankelijk en maken het mogelijk de metingen en monsternames op veilige wijze te verrichten.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (cited by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (context by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-de097f91043df45d9feee1bd (context by lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7)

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

### flemish-vlarem-ii-1995 p-6937b77f7161c1fc4e674c44 (cited by lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7)

```text
ART. 4.1.12.4. (vanaf 2013-09-20)
Na een voorval treft de exploitant, afhankelijk van de gevolgen die hetzij onmiddellijk hetzij na verloop van tijd kunnen optreden en overeenkomstig de toepasselijke reglementering, de nodige maatregelen voor de schoonmaak en voor het herstel van het leefmilieu.
De exploitant informeert de afdeling, bevoegd voor milieuhandhaving over de geplande maatregelen en brengt de afdeling op de hoogte van de uitvoering daarvan.
```

### flemish-vlarem-ii-1995 p-fdabaaee85bfd7b510c24669 (cited by lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7)

```text
ART. 4.1.12.5. (vanaf 2013-09-20)
Na een voorval treft de exploitant de nodige maatregelen om herhaling van het voorval te voorkomen.
De exploitant informeert de afdeling, bevoegd voor milieuhandhaving over de geplande maatregelen en brengt de afdeling op de hoogte van de uitvoering daarvan.
```

### flemish-vlarem-ii-1995 p-6b1a3007808b00a8ed942f4f (context by lk-ae89e478-1dbf-4499-b4d4-f90ece8e8bc7)

```text
ART. 4.4.5.3. (vanaf 2013-09-20)
Waarschuwingsfase
```

### flemish-vlarem-ii-1995 p-9e8daba4a704169deaeb5b19 (context by lk-aeb558b1-6d36-415d-b6ad-b5f35307fd64)

```text
ART. 1.3.4.2. (vanaf 2021-06-24)
De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht:
1° maakt jaarlijks een verslag op over de geleverde prestaties en de interne kwaliteitszorg, en stuurt dit aan de afdeling, bevoegd voor erkenningen;
2° neemt deel, rechtstreeks of via de Intergewestelijke Cel voor Leefmilieu (IRCEL), aan de door het referentie-laboratorium van de EU georganiseerde externe kwaliteitscontroles inzake meetnetten voor de luchtkwaliteit; de resultaten van deze activiteiten worden opgenomen in het jaarverslag, bedoeld in 1°.
```

### flemish-vlarem-ii-1995 p-103af03dc7b4ab3c5f8b12b5 (cited by lk-aeb558b1-6d36-415d-b6ad-b5f35307fd64)

```text
ART. 4.1.5.4. (vanaf 2021-06-24)
Als een inrichting die bestemd is voor het winnen of het kunstmatig aanvullen van grondwater, of een gedeelte ervan, definitief buiten gebruik wordt gesteld, is de exploitant verplicht dat binnen een termijn van drie maanden te melden aan De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, ongeacht de klasse waarin de inrichting is ingedeeld. De voormelde afdeling bezorgt onverwijld een kopie van die melding aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014.
```

### flemish-vlarem-ii-1995 p-f3e18bb2072c720a89cd0738 (context by lk-aeb558b1-6d36-415d-b6ad-b5f35307fd64)

```text
ART. 5.53.4.8. (vanaf 2021-06-24)
Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wij­ziging of verbouwing van een grondwaterwinning of grondwater­winningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, be­zorgt de exploitant de volgende gegevens aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering:
1° ...;
2° ...;
3° ...;
4° ...;
5° ...;
6° ...;
7° de kwaliteit van het opgepompte grondwater aan de hand van de analyseresultaten bedoeld in artikel 5.53.4.5. § 1;
8° ...;
9° ...;
10° vanaf een vergund debiet van 1.000.000 m3 per jaar, het verslag van een deskundig uitgevoerde pomp­proef;
11° ....
```

### flemish-vlarem-ii-1995 p-f1cbfa6394d242593c42f759 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§7. Andere constructies
Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond.
```

### flemish-vlarem-ii-1995 p-166c9b961ba257811e573b14 (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§8. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:
De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht.
De mestsilo moet zodanig zijn uitgevoerd dat, rekening houdend met het wisselend vullingsniveau, er geen ruimten boven de meststof kunnen ontstaan die van de buitenlucht volledig zijn afgesloten.
Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden.
HOOFDSTUK III REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN FOLIEBASSINS EN MESTZAKKEN
```

### flemish-vlarem-ii-1995 p-f06e35b4504e7e1307015f69 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92)

```text
§1. Levensduur
De constructie van een foliebassin en van een mestzak, of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste 10 jaar. In afwijking van het voorgaande geldt voor de UV-bestendige beschermfolie een minimale levensduur van 5 jaar.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-aebea175-fa1f-46ee-bc35-5f41808efd92, lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-b67e08f980da06907f2109f7 (context by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§1. Grondplaat
De grondplaat is een betonplaat, die minstens licht gewapend moet zijn en een dikte heeft van minimum 15 cm.
Zij moet worden ontworpen en uitgevoerd volgens NBN N 15-001, NBN B 15-103 en NBN B 15-104. Voor de berekening mag eveneens gebruik gemaakt worden van ENV 1992 (Eurocode 2). De ontwerper dient rekening te houden met de draagkracht en de zettingsgevoeligheid van de grond en met al de krachten, die zullen aangrijpen op de plaat.
Met betrekking tot de duurzaamheid moet zij o.a. voldoen aan AL de volgende voorwaarden :
een cement met een hoge sulfaatbestendigheid en low alkali moet gebruikt worden;
het beton moet beantwoorden aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5b (matig agressieve omgeving);
maximum water-cementfaktor van 0,5 en een minimum cementgehalte van 300 kg per m3;
het beton behoort minstens tot sterkteklasse C 25/30;
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-2503894e3898e48b4f663c7d (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
het beton moet drager zijn van het merk van overeenkomstigheid BENOR.
De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt.
Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht.
Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-af021c3a-98ca-4855-9ed0-f06dc7252d23)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-495056c89be37053114ea341 (context by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.45.6.0.1. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-3527c6381cada72deb9a4db9 (cited by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.53.2.3. (vanaf 2014-10-04)
Het herboren van grondwaterwinningsputten is toegelaten mits:
1° deze worden aangelegd volgens de voorwaarden bepaald in de verleende vergunning;
2° dit geen weerslag heeft op het totaal vergunde debiet;
3° geen andere watervoerende laag wordt aangeboord;
4° de nieuwe grondwaterwinningsputten gelegen zijn op een afstand van minder dan 10 meter van de te vervangen grondwaterwinningsputten en op de kadastrale percelen, opgenomen in het vergunningsbesluit;
5° de oude niet-gebruikte putten ofwel worden afgedekt en opgevuld volgens de bepalingen van artikel 5.53.5.1, ofwel worden ingericht en gebruikt als peilput.
```

### flemish-vlarem-ii-1995 p-5c4900c5dfba2e50eeca4794 (context by lk-af3a4591-80ce-448e-a993-7d413b2634f1)

```text
ART. 5.53.6.2.4. (vanaf 2014-10-04)
Indien de inrichting toelaat het grondwater in meerdere richtingen rond te pompen, wordt er, in afwijking van artikel 5.53.3.1, één of meerdere meetinrichtingen voorzien, zodat het opgepompte volume grondwater per pomprichting en per watervoerende laag getotaliseerd kan worden. Daarnaast wordt er op elke spuileiding een meetinrichting voor het gespuide grondwater aangebracht. In afwijking van artikel 5.53.3.1, tweede lid, moet er alleen na een debietmeter die op een spuileiding staat, een kraan geplaatst worden met een inwendige schroefdraad die geschikt is voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-0bf3607738fe4984153fafef (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | 3
2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T
3° | meer dan 30.000 liter | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
1° | 300 liter tot en met 1000 liter | 3
2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T
3° | meer dan 10.000 liter | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
1° | tot en met 3000 liter | 3
2° | van meer dan 3000 liter tot en met 10.000 liter | 2 | T
3° | van meer dan 10.000 liter | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-22135b35a1b520c65918ddbf (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
1° | meer dan1 kg tot en met 100 kg | 3
2° | meer dan 100 kg tot en met 1 ton | 2 | | | | A
3° | meer dan 1 ton | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3
2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*
3° | meer dan 500 ton | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 10 ton | 3
2° | meer dan 10 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
1° | | 50 kg tot en met 2 ton | 3
2° | a) | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
| c) | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
3° | a) | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cf07eeeec4bfe8f8acb5bee5 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
| 3° | meer dan 5 ton | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
1° | a) | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
b) | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 100 ton | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 50 ton | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 2 ton | 3
```

