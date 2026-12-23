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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb

- inputSha256: `e1768228e54d4c53a66eb64ab8d7cef742b29c4fca4dcf55583e7fa719c42554`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (context), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (cited), flemish-vlarem-ii-1995/p-4beac4dff9d1247884d9b24c (context), flemish-vlarem-ii-1995/p-cfe20bfdf5553c99b4fa38b5 (context), flemish-vlarem-ii-1995/p-fa528671d80c0aea1ba92a92 (cited), flemish-vlarem-ii-1995/p-614fecf30a5997f318af63b7 (cited), flemish-vlarem-ii-1995/p-95a7e2c043f2baf999519251 (cited), flemish-vlarem-ii-1995/p-f1cbfa6394d242593c42f759 (cited), flemish-vlarem-ii-1995/p-166c9b961ba257811e573b14 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter II, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: manure silo minimum service life and construction materials (at least 20 years for concrete, steel or timber constructions, 10 years for inner liner foils and 10 years for other constructions)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"20 jaar voor betonnen, stalen of houten constructies;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"10 jaar voor folieconstructies voor binnenafdichtingsfolies;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa528671d80c0aea1ba92a92","versionStart":"2019-10-01","quote":"Aansluitingen tussen stalen silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-614fecf30a5997f318af63b7","versionStart":"2019-10-01","quote":"Houtconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende beschermd zijn tegen aantasting door insekten, schimmels, weersinvloeden enz."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-95a7e2c043f2baf999519251","versionStart":"2019-10-01","quote":"Het foliemateriaal voor de toepassing van de binnenafdichting van een mestsilo moet voldoen aan de voorwaarden zoals bepaald in hoofdstuk III van deze bijlage."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1cbfa6394d242593c42f759","versionStart":"2019-10-01","quote":"Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7ab73393f9f0c9301736f07","versionStart":"2019-10-01","quote":"10 jaar voor overige constructies."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e8","e10","e12"]},"action":{"text":"Design the silo to keep meeting the requirements for the minimum service life, keep steel and timber connections manure-tight and protected, and use liner foil meeting chapter III.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Other materials are allowed if an expert study demonstrates the design is sound.","evidenceIds":["e7"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e13"]}],"timing":[{"text":"For installations permitted before 1 October 2019, the obligations of art. 5.28.4.3, § 2 (stores of other liquid fertilisers) apply from 1 October 2022.","evidenceIds":["e15"]}],"quantities":[{"text":"At least 20 years for concrete, steel or timber constructions; 10 years for foil constructions for inner liner foils; 10 years for other constructions.","evidenceIds":["e2","e3","e14"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus reviews (claude-w25-rev-a and -b), the third minimum service life of annex 5.28, chapter II, § 1 (10 years for other constructions) and the transitional date of art. 5.28.4.3, § 2, last paragraph (1 October 2022 for installations permitted before 1 October 2019) were added from the same archived passages.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-0790c314-d81f-4c19-b221-5fb807f4d6c4

- inputSha256: `3c2e518a579d5085de757273faed835653d0723005a390fd42aece1b5ebc1358`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0790c314-d81f-4c19-b221-5fb807f4d6c4","kind":"definition","title":"Scope of the VLAREM II rules on stores of dangerous solids and liquids (art. 5.17.4.1.1 and 5.17.4.1.2): section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids; all CLP hazard pictograms of a product count, but for liquid fuels only pictogram GHS02; short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to the provisions of VLAREM II, unless the products are kept in stores in ports, along quays or in rail yards intended for regular short-term storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"}],"actor":{"text":"The operator of an installation of rubric 17 that stores dangerous solids or liquids.","evidenceIds":["e1"]},"action":{"text":"Applies section 5.17.4 to the storage, taking into account every CLP hazard pictogram of the product, and only GHS02 for liquid fuels.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Group 1 liquids are flammable liquids of CLP categories 1-3 with a flash point below 55 °C; group 2 includes liquid fuels and petroleum products marked GHS02 with a flash point of 55 °C or more (definitions of art. 1.1.2).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, waterway or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to the provisions of the regulation (VLAREM II as a whole, 'de voorschriften van dit reglement'), not only of section 5.17.4.","evidenceIds":["e5"]},{"text":"Stores in ports, along quays or in rail yards intended for regular short-term storage of such products remain subject to the rules.","evidenceIds":["e6"]}],"timing":[{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e2","e3"]}],"limitations":["Research packages rq-945dde36ae829df9afa1fb0ad0b2cccd, rq-96ec6cf8900651f4fed0b67f95dd046e (flemish-vlarem-ii-1995). Assigned passages p-256c0827eccaf30608e03f3f, p-aacda7fe0e35fb1c8d864038, p-bed215324516fc36b4f4ceb3; context passages p-87ff9921f54b4ffc71c6d2eb, p-e8ce2e1eb0d0e72cd9d78dae.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.1 and 5.17.4.1.2 (from 1 June 2015) as current, with no later or future version; the Official Gazette decrees that produced those article versions are not archived and were not read. Of the saved later amending decrees (industrial emissions and air quality, both of 1 October 2026; waste gas in the chemical sector, 12 September 2025), none amends these articles (checked 10 December 2026; in chapter 5.17 the last one changes only subsection 5.17.4.5, from 12 December 2026). Art. 1.1.2 is the one cited article with later versions: see the limitation on the liquid groups.","The liquid groups come from the definitions of art. 1.1.2 (passage p-7fe55cd0474f3b2d6fe48c65 of the version from 12 December 2026, flemish-vlarem-ii-art-1-1-2-2026-12-12): group 1 is flammable liquids of CLP hazard categories 1-3 with a flash point below 55 °C; group 2 is flammable liquids of category 3 marked only with GHS02 and liquid fuels and petroleum products marked with GHS02, in both cases with a flash point of 55 °C or more (diesel and heating oil normally, but the classification follows the product's label and safety data sheet); group 3 is other liquids with at least one hazard pictogram. The follow-up of 10 December 2026 compared the saved versions of art. 1.1.2 for 11 December 2026 only and from 12 December 2026 word for word with the version from 3 November 2026: they change only the air-quality definitions (chapter 2.5), the fugitive VOC definitions (section 4.4.6) and a typo, and leave the liquid-group and gas definitions unchanged.","Section 5.17.4 has later versions of several articles (2017, 2019, 2025 and 6 December 2026). The 2025 inspection regime for above-ground tanks (art. 5.17.4.3.16 to 5.17.4.3.18) is now proposed in lk-9ade937a-2bd6-4335-a24d-b09763fd62d7. Art. 5.17.4.1.8 and 5.17.4.1.10 are served as '...' by Codex itself (p-5cd1d5ecaa13933becc6429d, p-67783ff8494ce5fe1851413a) and cannot be read from the archive. The other later articles (for example 5.17.4.1.3, 5.17.4.1.4, 5.17.4.1.6, 5.17.4.1.9, 5.17.4.1.12, 5.17.4.1.13, 5.17.4.1.15 to 5.17.4.1.18, 5.17.4.1.21 and the 2025 articles of subsection 5.17.4.2) are in the archive but were not proposed in this batch.","Whether a fuel tank on a construction site (for machines) counts as short-term storage linked to transport was not researched; the transport exception reads as limited to transport and transhipment.","Which rubric applies to a given diesel or fuel product follows its label and safety data sheet (GHS02 or not); under the rubric 17 note of the classification list, liquid fuels without GHS02 are classified in rubric 6.4 instead of rubric 17.3, and so fall outside section 5.17.4. Flie must not conclude that a particular depot is or is not classified.","For Flie: a company that keeps diesel, heating oil or other labelled liquids at its depot or on a site may operate a rubric 17 or 6.4 installation once the classification thresholds are reached; Flie can at most record the storage, its classification as typed by the office and the related certificates and checks, and show these conditions as advice. Flie must not decide that a storage is classified or complies.","LR5 improvement 2026-12-23: two blind Opus reviews (claude-w25-rev-a and -b) found that this record also restated the classification thresholds of annex 1 (rubrics 17.3.2.1.1, 6.4 and 17.4) and the rubric 17 note on liquid fuels without GHS02, which are separate rules of another part of the instrument already held by ACTIVE records, and that the rubric 17.4 band was stated without its packaging limit. The record is narrowed to the scope rule of art. 5.17.4.1.1 and 5.17.4.1.2; the classification list is in lk-220d70e6-d147-496a-839b-95f0be4b5c32 (rubric 17.3.2.1.1, with the rubric 17 note on liquid fuels without GHS02), lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 (rubric 6.4) and lk-b0457a31-1546-4395-9b54-bfe2aa08497f (rubric 17.4, packagings of at most 30 l or 30 kg). The transport exception is worded as the text has it: such storage is not subject to 'de voorschriften van dit reglement'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same. Amending decrees (read on 10 December 2026): the version from 3 November 2026 comes from art. 2 of the decree of 1 October 2026 on industrial emissions, the version of 11 December 2026 from the decree of 1 October 2026 on air quality, and the version from 12 December 2026 from art. 2, 4° to 14°, of the decree of 12 September 2025 on waste gas in the chemical sector (put in force on 12 December 2026 by its art. 100); none of them changes the definitions of the liquid groups."]}
```

## lk-0a12c7f7-44c2-42e4-8313-388173041193

- inputSha256: `99380c9924efc3316e0d340e139ecb51067ac9ae45468057a9fa5b5e90a909eb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a12c7f7-44c2-42e4-8313-388173041193","kind":"definition","title":"VLAREM II art. 1.1.2, general definitions (version from 12 December 2026, Codex version 1533300; wording unchanged since 3 November 2026): a 'code of good practice' is the written, publicly accessible rules on building, transporting, placing, operating, maintaining and dismantling an installation or part of it, including product standards and generally accepted rules of good workmanship; in any case these include, in this order of precedence where they conflict, Belgian laws, decrees and orders, Belgian standards, CEN standards, VITO standards, ISO standards, rules of recognised inspection bodies or recognised environmental experts, and rules of manufacturers or distributors","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"code van goede praktijk\": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Worden in elk geval beschouwd als code van goede praktijk:\na. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,\nb. de Belgische normen,\nc. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),\nd. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),\ne. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),\nf. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,\ng. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;\nin geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."}],"actor":{"text":"Operators and installers who must build, place, maintain or inspect a classified installation (for example a tank or bund) according to a 'code of good practice' under VLAREM II.","evidenceIds":["e5","e7"]},"action":{"text":"Identify the applicable code of good practice as the written, publicly accessible rules on building, transport, placing, operating, maintaining and dismantling the installation, including product standards and accepted rules of good workmanship, and apply the listed sources in the stated order of precedence when they conflict.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The listed sources always count as a code of good practice: (a) applicable Belgian laws, decrees and orders, (b) Belgian standards, (c) CEN standards, (d) VITO standards, (e) ISO standards, (f) rules of recognised inspection bodies or recognised environmental experts, (g) rules of manufacturers or distributors.","evidenceIds":["e6"]}],"exceptions":[{"text":"The definitions apply throughout the order unless a provision states otherwise.","evidenceIds":["e7"]}],"timing":[{"text":"The definition is cited from the version of art. 1.1.2 in force from 12 December 2026 (Codex version 1533300, no end date in the archived copy).","evidenceIds":["e5","e6","e7"]}],"limitations":["Read in the archived Codex Vlaanderen article version of art. 1.1.2 from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, version 1533300, no end date), whose definition of 'code van goede praktijk', list a. to g. with the order of precedence and the sentence on application to other parts of the text were compared word for word with the version from 3 November to 10 December 2026 (flemish-vlarem-ii-1995, SHA-256 1acee144…) and with the one-day version of 11 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-11, version 1553446): the wording is identical. The table of contents of the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 1.1.2 as '12/12/2026 - ...'. The amending decrees of 1 October 2026 (air quality) and 12 September 2025 (waste gas, chemical sector) change other definitions only. Later amendments and the Belgian Official Gazette text were not verified.","The list is not exhaustive ('in elk geval'); which code applies to a given tank, pipe or installation is set in the sectoral articles and the permit. Flie should not pick a standard on the company's behalf.","LR5 improvement 2026-12-23: two blind Opus reviews (claude-w25-rev-a and -b) found the record bound to the version of art. 1.1.2 that ended on 10 December 2026 (flemish-vlarem-ii-1995, passage p-48da6d7684e6d9148a1ac489) with a stale limitation. The definition is now cited only from the version from 12 December 2026 (e5 to e7; e6 also quotes points f. and g. and the precedence clause in full); the quotations of the earlier version, whose wording is identical, were replaced, and title, timing and the first limitation are updated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd

- inputSha256: `441fcddbca6b8b2e117947e75217e62e08df7d607105ac08423ea54e5e4cb366`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (cited), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd","kind":"obligation","title":"VLAREM II art. 5.16.4.4.10 § 1 (buried LPG tanks and underground pipes at motor-fuel refuelling stations): installed, coated and cathodically protected per a code of good practice; 5 m minimum horizontal distance from openings of dwellings and of work rooms not under the open-fire ban, public roads, neighbouring property and sewers; coating checked by a recognised environmental expert after placing and before covering with a 50 cm layer of inert, non-combustible sieved material; cathodic protection checked at least yearly; a wire-mesh fence at least 2 m high at least 1 m from the tank with no vehicles inside; the tank is removed or made gas-free (e.g. filled with sand) when finally taken out of service","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."}],"actor":{"text":"Operator of a motor-fuel refuelling station with buried LPG tanks or underground LPG pipes, an installation of subrubric 16.4 of the classification list to which section 5.16.4 applies (and, in practice, whoever installs or removes them).","evidenceIds":["e1","e7","e11"]},"action":{"text":"Install buried tanks and underground pipes with coating and cathodic protection, keep the minimum distances, have the coating checked before covering and the protection checked yearly, fence the tank, and remove the tank or prevent gas remaining in it when it is finally taken out of service.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Applies without prejudice to subsection 5.17.3.3.","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to installations of subrubric 16.4 of the classification list; it does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels (art. 5.16.4.1.1).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Other anchoring methods giving an equivalent guarantee are allowed.","evidenceIds":["e4"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that depart from the provisions of section 5.16.4 (art. 5.16.4.4.10, § 2) and of subsection 5.16.4.4 (art. 5.16.4.4.0, 6°), so the § 1 conditions are not absolute for a company's own LPG refuelling point.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Coating check after the tank is placed in the excavation and before it is covered.","evidenceIds":["e4"]},{"text":"Cathodic protection checked at least once a year.","evidenceIds":["e5"]},{"text":"Removal or gas-freeing when the tank is definitively taken out of service.","evidenceIds":["e7"]}],"quantities":[{"text":"5 m minimum horizontal distance.","evidenceIds":["e2"]},{"text":"50 cm cover of inert, non-combustible sieved material.","evidenceIds":["e4"]},{"text":"Fence at least 2 m high, at least 1 m from the tank.","evidenceIds":["e6"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Points 3°, 4°, 6°, 7° and 9° (soil survey for the corrosion advice, dielectric resistance of at least 3 kV/mm, polarisation potential of -850 mV or -950 mV, electrical insulation, approval certificate contents) were read but are only summarised here; read the full passage. Subsection 5.17.3.3 (outside this batch) was not checked.","The passage does not say whether a contractor removing or filling a decommissioned tank needs other permits, soil investigations or waste handling; those questions were not researched.","LR5 improvement 2026-12-23: two blind Opus reviews (claude-w25-rev-a and -b) found the permit derogation for company vehicles refuelled on site with LPG (art. 5.16.4.4.10, § 2; art. 5.16.4.4.0, 6°) and the scope of section 5.16.4 (art. 5.16.4.1.1: subrubric 16.4, not the loading and unloading of tank trucks, tank wagons and loading vessels) missing; both are added, and the e4 quotation is extended to the alternative-anchoring clause. The archived Codex text gives no start date for the cited version of art. 5.16.4.1.1 (heading '(vanaf )', and '(... - ...)' in the table of contents of the Codex copy of 13 December 2026); art. 5.16.4.4.0 and 5.16.4.4.10 are listed there as '(01/10/2019 - ...)'. Points 10° and 11° of § 1 are also restated in art. 5.16.4.4.0, 2° and 3°; § 1 is kept as one record because it is one list of conditions with the same actor and trigger.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-0cac25e5-5765-4383-a931-2466db01d502

- inputSha256: `b5acb6ca79d7a61dde238373a73744d3af810c1c0a51319b8a915b196b3ca41f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-103af03dc7b4ab3c5f8b12b5 (context), flemish-vlarem-ii-1995/p-f3e18bb2072c720a89cd0738 (cited), flemish-vlarem-ii-1995/p-aa4f958cb65447bb0bc594dc (context), flemish-vlarem-ii-1995/p-b450be85c9d09d3ac9634d51 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (cited), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0cac25e5-5765-4383-a931-2466db01d502","kind":"deadline","title":"Data after drilling a large groundwater extraction (VLAREM II art. 5.53.4.8, wording from 24 June 2021): at the latest ninety days after drilling, re-drilling, constructing, modifying or rebuilding a groundwater extraction or extraction unit with a permitted volume of more than 30,000 m3 a year, the operator sends data, including the quality of the pumped groundwater, to the VMM entity competent for groundwater advice; from 1,000,000 m3 a year a pumping-test report is added","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wij­ziging of verbouwing van een grondwaterwinning of grondwater­winningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, be­zorgt de exploitant de volgende gegevens aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"7° de kwaliteit van het opgepompte grondwater aan de hand van de analyseresultaten bedoeld in artikel 5.53.4.5. § 1;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3e18bb2072c720a89cd0738","versionStart":"2021-06-24","quote":"10° vanaf een vergund debiet van 1.000.000 m3 per jaar, het verslag van een deskundig uitgevoerde pomp­proef;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5105981344cd985ee9aa7db","versionStart":"2025-04-08","quote":"§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"}],"actor":{"text":"The operator of a groundwater extraction or groundwater extraction unit (rubric 53).","evidenceIds":["e1"]},"action":{"text":"Send the listed data to the entity of the Flemish Environment Agency competent for groundwater advice, including the quality of the pumped groundwater based on the analyses of art. 5.53.4.5 § 1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section 5.53.4, which contains this article, applies only to activities classified in the first class of rubrics 53.5.2°, c), 53.6, 53.7, 53.8 and 53.12.","evidenceIds":["e4"]},{"text":"The permitted volume exceeds 30,000 m3 a year.","evidenceIds":["e1"]},{"text":"Triggered by drilling or re-drilling, or by the construction, modification or rebuilding of the extraction or extraction unit.","evidenceIds":["e1"]}],"exceptions":[{"text":"Dewatering technically needed to carry out works or lay utilities is rubric 53.2 of the classification list (version from 3 November 2026), which art. 5.53.4.1, § 1 does not list, so section 5.53.4 and this duty do not apply to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"At the latest ninety days after the drilling, re-drilling, construction, modification or rebuilding.","evidenceIds":["e1"]}],"quantities":[{"text":"Threshold of more than 30,000 m3 a year of permitted volume.","evidenceIds":["e1"]},{"text":"From a permitted flow of 1,000,000 m3 a year, the report of an expertly performed pumping test is also sent.","evidenceIds":["e3"]}],"limitations":["Items 1° to 6°, 8°, 9° and 11° are shown as '...' (repealed or not reproduced) in the archived text; the full list of data in force must be checked in the official text.","Construction dewatering: dewatering technically needed to carry out works or lay utilities is rubric 53.2 of the classification list (annex 1, rubrics 46 to 56.2, version from 3 November 2026 to 25 September 2027, Codex version 1553171), and art. 5.53.4.1, § 1 limits section 5.53.4 to first-class activities of rubrics 53.5.2°, c), 53.6, 53.7, 53.8 and 53.12, so this duty does not reach a rubric 53.2 dewatering. Whether a particular pumping is rubric 53.2 or another rubric follows from the site's permit or notification and was not verified; the classification-list version from 26 September 2027 was not compared.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-23: after a blind Opus review (claude-w25-rev-b) the open question whether construction dewatering is covered is answered from the texts: rubric 53.2 is not among the rubrics of art. 5.53.4.1, § 1.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-0d239501-5d3b-41e2-be46-0388dfc76d6c

- inputSha256: `7d15beedb4784ea772ff7f785357b5c3f8d5051e0a5fd0baa8880b89fb939783`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-76ada976dabee51405961405 (context), flemish-vlarem-ii-1995/p-b9df34378171a26e81b9b36d (cited), flemish-vlarem-ii-1995/p-d2c6233d5f77b873cd28916e (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context), flemish-vlarem-ii-1995/p-d022b594267c49b159220165 (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (cited), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (context), flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (cited), flemish-vlarem-ii-1995/p-ac549ce3116ebb21404893c2 (context), flemish-vlarem-ii-1995/p-b02719ff4d4c63be4aa3f3ed (context), flemish-vlarem-ii-1995/p-bba69c450484a67ccd845958 (cited), flemish-vlarem-ii-1995/p-b95b106c96f5ee35348b7ce6 (cited), flemish-vlarem-ii-1995/p-9a380d236452f66cc3cf9e09 (context), flemish-vlarem-ii-1995/p-d088c7e86d113785730a343c (cited), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (cited), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (context), flemish-vlarem-ii-1995/p-7449c19f7a1e012d8e492100 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d239501-5d3b-41e2-be46-0388dfc76d6c","kind":"threshold","title":"Flemish VLAREM II art. 4.4.7.2.2bis (non-channelled dust emissions): silos for dusty substances of dust category SC1 (dust-sensitive, not wettable) or SC2 (dust-sensitive, wettable) are fitted with a dust removal installation, with a dust emission limit value of 10 mg/Nm followed by a character shown as '®' in the archived text (evidently mg/Nm³, not confirmed against the Belgian Official Gazette); for installations permitted before 1 July 2014 this applies from 1 July 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"ART. 4.4.7.2.2bis. (vanaf 2014-10-02)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87fd1d1174fb9dab07442b57","versionStart":"2013-04-19","quote":"§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dfa05101451144b877e58355","versionStart":"2019-10-01","quote":"Cement | vochtgehalte 0,3 % | SC1 | 5)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bba69c450484a67ccd845958","versionStart":"2019-10-01","quote":"Gips | | SC1"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d088c7e86d113785730a343c","versionStart":"2019-10-01","quote":"Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aae6ff484820d53a326d2261","versionStart":"2019-10-01","quote":"| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b95b106c96f5ee35348b7ce6","versionStart":"2019-10-01","quote":"Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :\n1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld."}],"actor":{"text":"The operator of a classified installation with silos storing SC1 or SC2 dusty substances.","evidenceIds":["e1","e5","e4"]},"action":{"text":"Fits the silos with a dust removal installation meeting the dust emission limit value.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to silos storing dusty substances of dust category SC1 or SC2.","evidenceIds":["e1","e3"]},{"text":"Annex 4.4.7.1 (version from 1 October 2019) places cement (moisture 0.3 %) and gypsum in SC1 and fly ash (moisture < 1 %) and coarse sand for concrete, masonry and filter use in SC2, and coarse aggregate for concrete (gravel, limestone, granulate) in SC3; silos of SC1 or SC2 products fall under the rule unless the operator determines another category under art. 4.4.7.2.1.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Since 1 January 2014 the operator itself determines the dust category, on the basis of comparable substances in annex 4.4.7.1 or a test developed for it, where a listed substance's physico-chemical properties during its stay on the site consistently place it in another category, or where the substance is not listed; the operator records the category and its reasons for the supervising authority (art. 4.4.7.2.1). The annex listing is therefore not conclusive for a given silo.","evidenceIds":["e13","e14"]}],"timing":[{"text":"For installations permitted before 1 July 2014, the rule applies from 1 July 2017.","evidenceIds":["e2"]}],"quantities":[{"text":"Dust emission limit value 10 mg/Nm³ (the source shows 'mg/Nm®'; the quote stops before that character; see the limitations).","evidenceIds":["e6"]}],"limitations":["Research package rq-294c1b34fbdcf3b344f145678c4f00bc (flemish-vlarem-ii-1995). Assigned passage p-b9df34378171a26e81b9b36d; context passages p-4a670db8708e3fb17d08efb8 (art. 4.4.7.2.1, version from 1 October 2019, dust categories) and p-87fd1d1174fb9dab07442b57 (art. 4.4.7.1.1 § 1).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.4.7.1.1 (version from 19 April 2013), art. 4.4.7.2.1 (version from 1 October 2019) and art. 4.4.7.2.2bis (version from 2 October 2014) as the current versions, with no later or announced future version. Annex 4.4.7.1 is cited in its version from 1 October 2019, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Unit (phase-2 follow-up): the character after 'mg/Nm' is U+00AE ('®') in Codex Vlaanderen itself, both in the consolidated article (WetgevingArtikelVersie 1250473, read on 9 December 2026) and in Codex's copy of the inserting provision (art. 4.1.2.4 of the Flemish government decree of 16 May 2014, 'titel III van het VLAREM', Belgian Official Gazette 22 September 2014, p. 74170, numac 2014035934); it is not an error of Flie's conversion. The Gazette original could not be read (the Gazette site answered with a bot challenge). VLAREM II writes every comparable limit as 'mg/Nm³' or 'mg/Nm3' and the same character appears once more, in an NOx limit, so 'mg/Nm³' is the evident reading, but it stays unconfirmed against the Gazette; the quote stops before the character. Section 4.4.7 applies to classified installations; whether a mobile cement silo on a construction site is part of a classified installation was not verified (art. 5.30.0.1 § 2 excludes concrete and mortar mixers and works-linked mineral treatment from chapter 5.30, and rubric 30.3 classifies mortar and concrete plants by installed power, see lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf).","Art. 4.4.7.2.3 (version from 23 February 2017; the passage index labels the text range p-43a2c3799b69fe5f7930a825 'Art. 4.4.7.2.4' mechanically) limits only arts. 4.4.7.2.4 to 4.4.7.2.9 to installations with more than 5,000 m2 of storage area or more than 70,000 tonnes a year of transhipment, unless the permit provides otherwise; by its terms it does not limit art. 4.4.7.2.2bis, and its thresholds are not a condition of this rule. The scope record is lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213.","For Flie: no measurement belongs in Flie; a company that runs a classified depot with silos could record the permit condition as its own data.","LR5 improvement 2026-12-23: after a GPT-6.2 review (chatgpt-p1020-20261214-2105) and two blind Opus reviews (claude-w25-rev-a and -b), the title no longer states the unit as mg/Nm³ but as the archived text shows it (the reading mg/Nm³ stays unconfirmed), the operator's own determination of the dust category under art. 4.4.7.2.1, third paragraph, is added as an exception to the annex listing, and the limitation on art. 4.4.7.2.3 now states that it names only arts. 4.4.7.2.4 to 4.4.7.2.9.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-10255010-6550-492b-b523-c8ef9d908bce

- inputSha256: `8b37007a6ec9460ff4d79cf2f5bf78ebcfcc5a1737e1acd50adbe1d45547b29e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (context), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (cited), flemish-vlarem-ii-1995/p-ab56b748e24d114362314115 (cited), flemish-vlarem-ii-1995/p-bc87d190ff4073343abfa7d3 (cited), flemish-vlarem-ii-1995/p-16e1fcb40d60de99a9cb4b59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10255010-6550-492b-b523-c8ef9d908bce","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 19.6 (version from 3 November 2026): a store of wood, bark, reed, flax, straw or similar products is, wholly in an industrial area, class 3 above 40 m³ up to 400 m³ indoors or above 200 m³ up to 1600 m³ outdoors and class 2 above those; partly or wholly in another area, class 3 above 40 m³ up to 200 m³ indoors or above 200 m³ up to 800 m³ outdoors and class 2 above those","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:\n1° | als de inrichting volledig is gelegen in een industriegebied:\na) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3\nb) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3\nc) | meer dan 400 m3 in een lokaal | 2 | T\nd) | meer dan 1600 m3 in openlucht | 2 | T"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:\na) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc87d190ff4073343abfa7d3","versionStart":"2026-11-03","quote":"b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3\nc) | meer dan 200 m3 in een lokaal | 2 | T\nd) | meer dan 800 m3 in openlucht | 2 | T"}],"actor":{"text":"The operator of a store of wood, bark, reed, flax (woody part), straw or similar products, for example a carpentry, timber-frame or roofing company storing them at its yard or workshop.","evidenceIds":["e2","e3"]},"action":{"text":"Classifies the wood store under rubric 19.6 by volume, indoor or outdoor storage and the area it lies in.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Wholly in an industrial area: indoors above 40 m³ up to 400 m³ class 3 and above 400 m³ class 2; outdoors above 200 m³ up to 1600 m³ class 3 and above 1600 m³ class 2.","evidenceIds":["e2"]},{"text":"Wholly or partly in another area: indoors above 40 m³ up to 200 m³ class 3 and above 200 m³ class 2; outdoors above 200 m³ up to 800 m³ class 3 and above 800 m³ class 2.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Stores listed in rubric 48 are excluded.","evidenceIds":["e2"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"40, 200, 400, 800 and 1600 m³.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)'. The table of contents of the later Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists 'Rubriek 19 tot 20.5. (03/11/2026 - ...)' with no end date or later version. Later amendments and the authentic annex in the Belgian Official Gazette were not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The rubric 19 title exception for processing wood linked to actual building or demolition works (lk-ad1da95c-…) concerns processing, not storage at a yard; whether a stock on a building site is a 'store' was not addressed. The 2° rows run across two passages; the split was joined by reading both.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","LR5 improvement 2026-12-23: after two blind Opus reviews (claude-w25-rev-a and -b), the actor is the operator of any such store (the rubric does not depend on the trade), and the force limitation records the Codex listing of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1129938a-9706-4715-98d3-de5154ae4b72

- inputSha256: `1bdcc60277fdcfc8fa45f7d388c736473565297acfc46392dbd1026ee29ee2f0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a4c71208efb69baa6507bc67 (context), flemish-vlarem-ii-1995/p-cd3534fa18b591974dfbb630 (cited), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-vlarem-ii-1995/p-0a44de536bb30d456572d8fd (context), flemish-vlarem-ii-1995/p-c8437b6694c06c1c54a7f209 (cited), flemish-vlarem-ii-1995/p-7eec2c4875e9011de0ce37b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1129938a-9706-4715-98d3-de5154ae4b72","kind":"threshold","title":"VLAREM II annex 1, rubric 29.5.4 (version from 3 November 2026): installations for blasting metals or metal objects, or blasting with sand or other products, are classified by installed motive power (class 3 from 5 kW, class 2 above 200 kW in an industrial area or above 100 kW elsewhere, class 1 above 1,000 kW in an industrial area or above 500 kW elsewhere); blasting of a building or another fixed structure is excluded from the rubric; the heading of rubric 29 also takes mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the execution of actual building or demolition works out of rubric 29 as a whole","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A\nb) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B\nb) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8437b6694c06c1c54a7f209","versionStart":"2026-11-03","quote":"29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."}],"actor":{"text":"The operator of a blasting installation (for example a contractor's own permanent blasting workshop, where the blasting is not linked to the execution of actual building or demolition works).","evidenceIds":["e1","e5"]},"action":{"text":"The blasting installation is classified in class 3, 2 or 1 of rubric 29.5.4 according to its total installed motive power and whether it lies wholly in an industrial area.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The rubric covers installations for blasting metals or metal objects, or blasting with sand or other products, classified by total installed motive power and by location in or outside an industrial area.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rubric 29 heading: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the execution of actual building or demolition works is not classified in rubric 29, so such blasting is not classified under rubric 29.5.4 either.","evidenceIds":["e5"]},{"text":"Blasting of a building or another fixed structure is excluded from rubric 29.5.4, so façade or structure blasting on site is not classified under this rubric (other rubrics or rules may still apply).","evidenceIds":["e1"]}],"quantities":[{"text":"Class 3: 5 kW to 200 kW in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e2"]},{"text":"Class 2: more than 200 kW to 1,000 kW in an industrial area, more than 100 kW to 500 kW elsewhere.","evidenceIds":["e3"]},{"text":"Class 1: more than 1,000 kW in an industrial area, more than 500 kW elsewhere.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubric 29.5.4 and the rubric 29 heading are quoted from the annex 1 version headed 'Rubriek 21 tot 29.5.10. (vanaf 2026-11-03)'. The Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists that version from 3 November 2026 with no end date and holds the same wording of the rubric 29 heading and of rubric 29.5.4; the readable annex copy flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 (Codex version 1553168, from 3 November 2026, no end date) holds the same heading (p-e124f6fbafc4cc1bfc6c1c48). The Belgian Official Gazette texts were not read. The rows for 3° b) of rubric 29.5.3 and 29.5.4 have identical wording, so the class-1 row quoted here also occurs at the start of the passage for rubric 29.5.3.","Only the description and the class (1, 2 or 3) are read from each row; what each class requires (notification or environmental permit) follows from the Decree on the environmental permit, not read here, and the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not established here: whether façade blasting on site is covered by other rules (noise, dust, asbestos, waste, the Codex on well-being at work); the exclusion only takes it out of this rubric.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-23: two Opus initial reviews (claude-w25-rev-a and -b) found that the record left out the exclusion in the heading of rubric 29 (same annex 1 version, p-c8437b6694c06c1c54a7f209). It is added as an exception with its own quote (e5) and the actor example is narrowed to blasting not linked to actual building or demolition works; the currency note now rests on the 13 December 2026 consolidation.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-189406a7-bc38-4f11-a484-00abfcd5bf3d

- inputSha256: `d8e125ef97ce2f7b20af83d507ee19c4a85b6d3308314d2d478bb35fb72b3149`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-vlarem-ii-1995/p-f522ea02bfad44a43dd99d94 (cited), flemish-vlarem-ii-1995/p-e50cdda28c7dbd3483c85b83 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-189406a7-bc38-4f11-a484-00abfcd5bf3d","kind":"threshold","title":"VLAREM II annex 1, rubric 55.1 (version from 3 November 2026; the archived version from 26 September 2027 has the same rubric 55.1 and 55.2 text): foundation borings, borings for monitoring wells for soil and groundwater analyses or for environmental conditions, borings to meet legal obligations and geotechnical borings up to 2.5 m below ground level are not classified under rubric 55.1; outside protection zone type III deeper geotechnical borings and borehole thermal energy storage borings no deeper than the depth criterion of annex 2quinquies are not classified either; other vertical borings are class 3 up to the depth criterion outside zone III, class 2 if deeper or inside zone III (less than 500 m), and borings from 500 m are class 1 (rubric 55.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3\n2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"}],"actor":{"text":"Whoever has a vertical boring made that is not a boring of rubric 52, 53, 54 or 55.3 (for example a geothermal heat-pump borehole or a geotechnical boring for a building project).","evidenceIds":["e1"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (class 2 or 1) for the boring according to rubric 55.1 or 55.2, unless the boring is one of the non-classified types.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Not classified under rubric 55.1: borings for monitoring wells for soil and groundwater analyses, borings for monitoring wells to meet environmental conditions for operating installations, borings to meet legal obligations, foundation borings, and geotechnical borings for ground-stability research up to 2.5 m below ground level.","evidenceIds":["e1"]},{"text":"Not classified under rubric 55.1 outside protection zone type III: geotechnical borings deeper than 2.5 m, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies.","evidenceIds":["e2"]}],"quantities":[{"text":"Other vertical borings: class 3 up to the depth criterion and outside protection zone type III; class 2 if deeper than the criterion or inside protection zone type III, with a depth of less than 500 m.","evidenceIds":["e3"]},{"text":"Borings from 500 m below ground level not classified in 53.6.3: class 1 (rubric 55.2).","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are quoted from the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)', which the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists as running from 3 November 2026 to 25 September 2027. The later version from 26 September 2027 is archived (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex version 1517813, passage p-87f7b308521ef41c52100c60, and in the 13 December 2026 consolidation); in it the text of rubrics 55.1, 55.2 and 55.3 reads word for word as the version quoted here, so the archived texts show no change to rubric 55 on that date. Whether the archived versions are in force was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","The depth criterion is a map in annex 2quinquies, not part of the quoted text. Drilling for these borings may be reserved to a VLAREL-recognised drilling company (discipline for vertical borings of rubric 55.1, lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b); non-classified borings also fall under part 6 of VLAREM II (art. 6.9.1.x, see research result P1-090). Neither was re-checked here.","The non-classified borings are taken out of rubric 55.1 only; a related activity can still fall under another rubric (for example pumping groundwater from a well under rubric 53).","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-23: the earlier note that the version from 26 September 2027 is not archived was wrong (Opus initial reviews claude-w25-rev-a and -b); that version was compared and leaves rubric 55 unchanged, and the title no longer ends the rule on 25 September 2027.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae

- inputSha256: `744552914fd6a4e37ed87cfc913fd1a9b210b889675d7c9f345923fce92ae65f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (context), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (cited), flemish-vlarem-ii-1995/p-600883dd85b882527207f3e8 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (cited), flemish-vlarem-ii-1995/p-2a1e70f94722b5347f742966 (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (cited), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (context), flemish-vlarem-ii-1995/p-793d3fd5fc485f34c5110bdd (cited), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae","kind":"obligation","title":"VLAREM II art. 4.1.7.1 (version from 23 February 2017): unless the applicable rules or the environmental permit provide otherwise, bulk solids that contain leachable substances of annex 2B and hazardous products under the CLP Regulation (the text joins the two with 'en'; whether both must be present is not settled) must be stored on a liquid-tight floor with a collection system; not applicable to landfills","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eaa4555c75b276f1ba6e29dc","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op afvalstortplaatsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"7. | minerale oliën en koolwaterstoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7a35ec4dea494716b8d145bf","versionStart":"2017-02-23","quote":"4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5d820cbdf247c4823fea65f","versionStart":"2017-02-23","quote":"§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-793d3fd5fc485f34c5110bdd","versionStart":"2017-02-23","quote":"§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit."}],"actor":{"text":"The operator of a classified installation that stores solids in bulk.","evidenceIds":["e2","e4"]},"action":{"text":"Stores bulk solids that contain leachable substances of annex 2B and hazardous products under the CLP Regulation on a liquid-tight floor with a collection system.","evidenceIds":["e2"]},"conditions":[{"text":"Annex 2B (list of dangerous substances for discharge into groundwater) names, among others, in list I mineral oils and hydrocarbons and substances with a carcinogenic, mutagenic or teratogenic effect in or via water, and in list II metals and their compounds such as zinc, copper, nickel, chromium and lead.","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Other applicable rules or the environmental permit may provide otherwise.","evidenceIds":["e1"]},{"text":"Not applicable to landfills.","evidenceIds":["e3"]}],"timing":[{"text":"Under art. 3.1.1 §§ 2 and 3 the provisions of parts 3 to 5 apply at once to new installations; to existing installations and changes to them they apply under the transitional provisions of chapter 3.2 or the derogating provisions of parts 4 and 5. Chapter 3.2 was not read for this record.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-eaa4555c75b276f1ba6e29dc; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.7.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.7.1 and art. 3.1.1 (both from 23 February 2017) and of annex 2 with annex 2B (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.7.1, art. 3.1.1 or annex 2 with annex 2B (the industrial-emissions decree repeals annex 1.1.2, not annex 2B). The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 202 (p-900424043dbf1fbbc48d7a8d) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in art. 4.1.7.1, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.7.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2B still rest on Codex.","The Dutch text joins the two kinds of content with 'en' ('uitloogbare stoffen van bijlage 2B en gevaarlijke producten'); whether both must be present or either suffices is not clear from the passage and was not resolved by reading annex 2B. Phase 2 (9 December 2026): annex 2B was read (p-7a35ec4dea494716b8d145bf and p-2f86736cd593167aa248f475 of flemish-vlarem-ii-1995). It lists families and groups of substances, not concentrations, so it does not say from which content a bulk material counts as containing 'leachable substances'; that threshold was not found in the archive.","For Flie: relevant to a yard storing, for example, contaminated soil, tar-containing rubble or metal-bearing residues in bulk; Flie can record the storage location the office enters, not classify the material.","LR5 improvement 2026-12-23: the title rendered the text's 'en' as 'or', a broader scope than the text supports (Opus initial review claude-w25-rev-a); it now uses 'and' and names the open question, which stays in the limitations. The timing rule of art. 3.1.1 §§ 2-3 for new and existing installations is added (Opus initial review claude-w25-rev-b). The Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 4.1.7.1 and 3.1.1 in their versions from 23 February 2017 with no end date.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-cc9c7408-40f0-431c-a80c-49ac19bc691b

- inputSha256: `52495d1733123dccbed397f60ed1fb2718bbe33ac8e0daa184b39a3068adac1d`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-256b709a51b33a30e8f1e701 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc9c7408-40f0-431c-a80c-49ac19bc691b","kind":"amendment","title":"VLAREL art. 53/6, 11° (future version from 1 January 2027): a recognised drilling company may only carry out works with equipment whose essential motor-driven parts have a GPS tracking system that sends information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen; the minister may set further rules on its operation, on which equipment must be fitted, and on the position, type-of-activity and operation data to be sent; the version in force until 31 December 2026 has no point 11°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"ART. 53/6. (vanaf 2027-01-01)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-a75eb364186f783cfa3ba105","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2027”."},{"id":"e6","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e4"]},"action":{"text":"Carry out works only with equipment whose essential motor-driven parts are fitted with a GPS tracking system sending information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen.","evidenceIds":["e2"]},"conditions":[{"text":"The minister may set further rules on the proper working of the GPS system, the equipment to be fitted, and the position, type-of-activity and operation data to be sent and how.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2027 (future version in the archived consolidation).","evidenceIds":["e1"]},{"text":"Art. 71 of the Flemish government decree of 6 September 2024 (in force 31 December 2024) replaces the year 2025 by 2027 in art. 90 of the Flemish government decree of 24 June 2022; the Codex consolidation shows point 11° from 1 January 2027.","evidenceIds":["e5","e6","e1"]}],"limitations":["Commencement: art. 71 of the Flemish government decree of 6 September 2024 (flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06, in force 31 December 2024 under its art. 72) replaces the year 2025 by 2027 in art. 90 of the Flemish government decree of 24 June 2022. That decree, which according to the explanatory note on art. 71 inserted the GPS duty (passage p-9429062fc8e659bc1f674a4c, the government's explanation, not law), is not archived, so the text of its art. 90 was not read. The explanatory note says that the commencement of the GPS duty is postponed and that the minister remains competent to set an earlier commencement by ministerial decree; no such ministerial decree is archived, and the Codex consolidation shows point 11° from 1 January 2027. Whether ministerial rules under the last paragraph apply was not checked.","This is tracking of drilling equipment sent to a government database, not employee location tracking; Flie should not take on or relay such data (Flie keeps no continuous location tracking). A drilling company's own GPS system is outside Flie.","The point 11° text was read only in the future version; its gap in the current version (points 10° then 12°) is consistent with a numbering reserved for it.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Predecessor wording (checked 10 December 2026 in the same saved Codex copy): the art. 53/6 version in force from 8 April 2025 to 31 December 2026 (passage p-845b0f007a8dcbd78183f0e1, quoted in lk-e258fab1-61b2-4dd3-997f-cbb327f247f1, lk-665d775a-17cd-46af-8a23-a553b05a875a and lk-8f0471c2-10cd-4495-aada-9e140a4ccad0) goes from point 10° to point 12° and has no point 11°.","LR5 improvement 2026-12-23: after blind Opus reviews (claude-w25-rev-a and -b of package lp-9997e2b4af810e2582d09fb6, claude-w25-rev-b of lp-6a98f951f92a63f3366e6dcf), the commencement chain (art. 71 of the decree of 6 September 2024 amending art. 90 of the decree of 24 June 2022) is named, with the possible earlier ministerial commencement taken from the explanatory note only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-4beac4dff9d1247884d9b24c (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§2. Funderingen/grondplaat
De funderingen/grondplaat kunnen uitgevoerd worden overeenkomstig de regels van goed vakmanschap onder hoofdstuk I.
```

### flemish-vlarem-ii-1995 p-cfe20bfdf5553c99b4fa38b5 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§3. Betonconstructie of metselwerk
De betonconstructies of het metselwerk kunnen uitgevoerd worden overeenkomstig de regels van goed vakmanschap onder hoofdstuk I.
```

### flemish-vlarem-ii-1995 p-fa528671d80c0aea1ba92a92 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§4. Staalconstructies
Staalconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende bestand en/of beschermd zijn tegen corrosie.
Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie.
Verbindingen en aansluitingen tussen onderdelen van de constructie moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid is verzekerd.
Aansluitingen tussen stalen silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd.
Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen corrosie gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn.
```

### flemish-vlarem-ii-1995 p-614fecf30a5997f318af63b7 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§5. Houtconstructies
Houtconstructies moeten al de gewenste waarborgen bieden van stevigheid, stabiliteit en dichtheid en moeten voldoende beschermd zijn tegen aantasting door insekten, schimmels, weersinvloeden enz.
Voor de toe te passen verbindingsmiddelen geldt dat deze een levensduur moeten bezitten die tenminste gelijk is aan die van de overige delen van de constructie.
Verbindingen en aansluitingen tussen onderdelen moeten zodanig zijn uitgevoerd dat op plaatsen, waar bij normaal gebruik druk van de meststof op de verbinding kan optreden, steeds de mestdichtheid verzekerd is. Hiertoe moeten verbindingen tussen hout en andere materialen steeds zijn uitgevoerd met daarvoor geschikte elastisch blijvende afdichtingsprofielen of -constructies met een levensduur die tenminste gelijk is aan de voorgeschreven levensduur van de overige delen van de constructie.
Aansluitingen tussen houten silowanden en de funderingsconstructie respectievelijk de grondplaat van de silo, moeten zodanig zijn uitgevoerd dat de mestdichtheid van de aansluiting is verzekerd.
Voor de onder het maaiveld liggende delen van de constructie moet de bestendigheid tegen aantasting gedurende de voorgeschreven minimale levensduur voldoende verzekerd zijn.
```

### flemish-vlarem-ii-1995 p-95a7e2c043f2baf999519251 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§6. Folieconstructies
Het foliemateriaal voor de toepassing van de binnenafdichting van een mestsilo moet voldoen aan de voorwaarden zoals bepaald in hoofdstuk III van deze bijlage.
```

### flemish-vlarem-ii-1995 p-f1cbfa6394d242593c42f759 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§7. Andere constructies
Indien een ander materiaal dan hierboven werd beschreven, wordt aangewend voor de constructie van een mestsilo dient de degelijkheid van de voorgestelde uitvoering door een studie van deskundigen te worden aangetoond.
```

### flemish-vlarem-ii-1995 p-166c9b961ba257811e573b14 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§8. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:
De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht.
De mestsilo moet zodanig zijn uitgevoerd dat, rekening houdend met het wisselend vullingsniveau, er geen ruimten boven de meststof kunnen ontstaan die van de buitenlucht volledig zijn afgesloten.
Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden.
HOOFDSTUK III REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN FOLIEBASSINS EN MESTZAKKEN
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-068d02ac-5c02-4f9d-af5b-e961067fa6bb)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-0790c314-d81f-4c19-b221-5fb807f4d6c4)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-0a12c7f7-44c2-42e4-8313-388173041193)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-0a12c7f7-44c2-42e4-8313-388173041193)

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

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (cited by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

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

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-103af03dc7b4ab3c5f8b12b5 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART. 4.1.5.4. (vanaf 2021-06-24)
Als een inrichting die bestemd is voor het winnen of het kunstmatig aanvullen van grondwater, of een gedeelte ervan, definitief buiten gebruik wordt gesteld, is de exploitant verplicht dat binnen een termijn van drie maanden te melden aan De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, ongeacht de klasse waarin de inrichting is ingedeeld. De voormelde afdeling bezorgt onverwijld een kopie van die melding aan de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014.
```

### flemish-vlarem-ii-1995 p-f3e18bb2072c720a89cd0738 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502)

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

### flemish-vlarem-ii-1995 p-aa4f958cb65447bb0bc594dc (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART 2.17.2. (vanaf 2021-07-10)
Er wordt een Administratief Team Luchtemissies Veeteelt opgericht.
Het Administratief Team Luchtemissies Veeteelt bestaat naast het Wetenschappelijk Comité Luchtemissies Veeteelt, vermeld in artikel 2.17.1, en adviseert over alle administratieve aangelegenheden inzake luchtemissies door veehouderijen en mestverwerking, inclusief de volgende luchtemissies: ammoniak, fijn stof, geur, biologische agentia en broeikasgassen. Dat gebeurt zowel op verzoek van de minister, het wetenschappelijk Comité Luchtemissies Veeteelt of de Mestbank, als op eigen initiatief.
Het Administratief Team Luchtemissies Veeteelt stelt een huishoudelijk reglement op en richt een secretariaat op.
Het Administratief Team Luchtemissies Veeteelt is samengesteld uit ambtenaren met expertise op het gebied van omgevingsvergunningen, milieueffectrapportage, handhaving van het omgevingsrecht, VLIF-steun, stallenbouw, emissiemodellering en het mestbeleid.
De minister benoemt de leden van het Administratief Team Luchtemissies Veeteelt op grond van hun expertise inzake de betreffende materies.
De minister benoemt voor elk van de leden, vermeld in het vierde lid, een plaatsvervanger.
```

### flemish-vlarem-ii-1995 p-b450be85c9d09d3ac9634d51 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
ART. 5.53.4.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (cited by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-0cac25e5-5765-4383-a931-2466db01d502)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-76ada976dabee51405961405 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.1.13.5. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-b9df34378171a26e81b9b36d (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.2bis. (vanaf 2014-10-02)
Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie. Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm®.
Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-d2c6233d5f77b873cd28916e (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 5.20.3.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d022b594267c49b159220165 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.1.1. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-ac549ce3116ebb21404893c2 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| fluid cokes | SC1
Derivaten en aanverwante producten | aardappelmeel | SC1
| aardappelschijfjes | SC1
| alfalfapellets | SC1
| amandelmeel | SC1
| appelpulppellets | SC1
| babassupellets | SC1
| babassuschroot | SC1
| beendermeel | SC1
| beenderschroot | SC1
| bierbostelpellets | SC1
| bladmeelpellets | SC1
| boekweitmeel | SC1
| cacaobonen | SC1 | 3)
| corndistillergrainpellets | SC1
| corndistillergrainmeel | SC1
| corncobpellets | SC1
| cornplantpellets | SC1
| citruspellets | SC1
| D.F.G. pellets (maiskiempellets) | SC1
```

### flemish-vlarem-ii-1995 p-b02719ff4d4c63be4aa3f3ed (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| sweetpotatopellets | SC1
| tapiochips | SC1
| tapiocabrokjes | SC1
| tapiocapellets, hard | SC1
| tapiocapellets, natives | SC1
| tarwemeel | SC1
| tarwepellets | SC1
| theepellets | SC1
| tucumschroot | SC1
| veevoederpellets | SC1
| zonnebloemzaadpellets | SC1
| zonnebloemzaadschroot | SC1
Dolomiet | brokken | SC3
| gemalen | SC1
Erts | amarilerts, brokken | SC3
| chroomerts | SC2
| ijzererts (zie IJzererts)
| kopererts | SC2
| looderts | SC2
| mangaanerts | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-bba69c450484a67ccd845958 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| tantalieterts | SC2
| titaanerts (zie Titaan)
| zinkblende | SC2
Ferrochroom, brokken | | SC3
Ferrofosfor, brokken | | SC3
Ferromangaan, brokken | | SC3
Ferrosilicium, brokken | | SC1
Fosfaat | gehalte vrij vocht >4 gew % | SC2
| gehalte vrij vocht <1 gew % | SC1
Gips | | SC1
| gipsstof grof (vochtgehalte 33,5 %) | SC2 | 4)
Glasafval | | SC3
Graan | boekweit | SC1
| gerst (vochtgehalte 4,2 %) | SC1 | 5)
| gort | SC1
| haver | SC3
| haverscreenings | SC1
| kaficorn | SC1
| lijnzaadscreenings | SC1
| maïs | SC1
```

### flemish-vlarem-ii-1995 p-b95b106c96f5ee35348b7ce6 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| milicorn | SC1
| mout | SC1
| raapzaadscreenings | SC1
| ricehusk | SC1
| rogge | SC1
| rijst | SC3
| sojagrits | SC1
| sorghumzaad | SC1
| tarwe | SC1
Graniet | | SC2 | 4)
Grind
Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3
Grond | grond (vochtgehalte 4,5 %) | SC2 | 4)
| leemgrond (vochtgehalte 3,6 %) | SC2 | 4)
| veengrond (vochtgehalte 50 %) | SC2 | 5)
| veengrond (vochtgehalte 60 %) | SC3 | 5)
| Klei- en leemgrond | SC2
Hoogovenslakken | | SC2
| slakken (vochtgehalte 0,2 %) | SC2 | 5)
Huisvuil | | ..
```

### flemish-vlarem-ii-1995 p-9a380d236452f66cc3cf9e09 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| linzen | SC1
| lupinezaad | SC1
| paardenbonen | SC1
| sojabonen | SC1
| sojabeanhusk | SC1
| sojascreenings | SC1
| wikken | SC1
Piekijzer | | SC2
Puin | te breken en te zeven - bevochtigbaar | SC2
| te breken en te zeven - niet bevochtigbaar | SC1
Puingranulaat | | SC3 | 5)
Pyrietas | | SC2
Polymeerprodukten | kunststofpoeder | SC1
Potas | | SC1
Puimsteen | | SC3
Roet | | SC1
Schroot | ferrometaal met een belangrijke mate van roestvorming | SC2
| schroot als reststof uit een afvalverbrandingsinstallatie | SC2
Shredderafval | lichte fractie (fluff en fines) en zware fractie | SC2
Shreddervoormateriaal | schroot en metaalhoudende materialen die bestemd zijn om verwerkt te worden in een metaalshredder | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-7449c19f7a1e012d8e492100 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
IJzererts | Beeshoek, fijn erts | SC3 | 1)
| Beeshoek, stuk erts | SC3 | 1)
| Bomi Hill, stuk erts | SC2
| Bong Range pellets | SC3 | 1)
| Bong Range concentraat | SC2 | 2)
| Braz. Nat. erts | SC2
| Carol Lake pellets | SC3 | 1)
| Carol Lake concentraat | SC2 | 2)
| Cassinga, fijn erts | SC2
| Cassinga, stuk erts | SC3 | 1)
| Cassinga pellets | SC3
| Cerro Bolivar erts | SC2
| Coto Wagner erts | SC3 | 2)
| Dannemora erts | SC2
| El Pao, fijn erts | SC2
| Fabrica pellets | SC3 | 1)
| Fabrica Sinter Feed | SC3
| Fabrica Special pellet ore | SC3
| F'Derik Ho | SC2
| Fire Lake pellets | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (context by lk-10255010-6550-492b-b523-c8ef9d908bce)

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

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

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

### flemish-vlarem-ii-1995 p-ab56b748e24d114362314115 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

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

### flemish-vlarem-ii-1995 p-bc87d190ff4073343abfa7d3 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3
c) | meer dan 200 m3 in een lokaal | 2 | T
d) | meer dan 800 m3 in openlucht | 2 | T
19.7. | [...]
19.8. | ...
19.9. | De industriële fabricage van een of meer van de volgende platen en panelen van hout: oriented strand board (OSB), spaanplaat, vezelplaat met een productiecapaciteit van meer dan 600 m³ per dag (Er kan overlapping zijn met een of meer subrubrieken van rubriek 19.) | 1 | M,X,E | A | M1
20. | Industriële inrichtingen die behoren tot bijzondere categorieën
20.1. | energie-industrie (zie ook rubriek 6)
20.1.1. | de productie van cokes | 1 | E,G,M,X,Yk | A | M1 | B,S
20.1.2. | Het raffineren van olie
a) het raffineren van aardolie | 1 | E,M,X | A | M1 | B,S
b) het raffineren van olie waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1
20.1.3. | het vergassen, vloeibaar maken of de pyrolyse van:
a) | steenkool | 1 | E,M,X | A | M1 | B,S
b) | andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer | 1 | E,M,X | A | M1 | B,S
20.1.4. | Inrichtingen voor het produceren van vaste brandstoffen:
20.1.4.1. | industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° | 1000 ton tot en met 10.000 ton | 2 | | | | A
2° | meer dan 10.000 ton | 1 | | B | M2 | B
20.1.4.2. | steenkoolwalserijen met een capaciteit van 1 ton per uur of meer | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995 p-16e1fcb40d60de99a9cb4b59 (context by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
20.1.4.3. | inrichtingen voor de fabricage van steenkoolproducten en vaste rookvrije brandstof | 1 | | A | M2 | B
20.1.5. | inrichtingen voor de productie van hydro-elektrische energie met een elektrisch vermogen van:
1° | 300 kW tot en met 500 kW | 3
2° | meer dan 500 kW tot en met 5000 kW | 2
3° | meer dan 5000 kW | 1 | E | B | M2
20.1.6. | Inrichtingen voor het opwekken van elektriciteit door middel van windenergie
1° | met een elektrisch vermogen van:
a) 300 kW tot en met 500 kW | 3
b) meer dan 500 kW tot en met 1.500 kW | 2
c) meer dan 1500 kW | 1 | E | B | M2
20.2. | productie en omzetting van metalen
20.2.1. | het roosten, pelletiseren of sinteren van ertsen, met inbegrip van zwavelhoudend erts | 1 | G,M,X,Yk | A | M1 | B, S
20.2.2. | de productie van ijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten met een capaciteit van
1° | 500 kg tot 2,5 ton per uur | 1 | G,M | A | M2 | O
2° | meer dan 2,5 ton per uur | 1 | G,M,X,Yk | A | M1 | A,S
20.2.3. | het smelten van ferrometalen met een productiecapaciteit per dag van:
1° | 1 ton tot en met 5 ton | 2 | | | | O
2° | meer dan 5 ton tot en met 20 ton | 1 | M | A | M2 | O
3° | meer dan 20 ton | 1 | M,X | A | M1 | A,S
20.2.4. | het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
```

### flemish-vlarem-ii-1995 p-a4c71208efb69baa6507bc67 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-cd3534fa18b591974dfbb630 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-0a44de536bb30d456572d8fd (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-c8437b6694c06c1c54a7f209 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-7eec2c4875e9011de0ce37b7 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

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

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-vlarem-ii-1995 p-f522ea02bfad44a43dd99d94 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | W | N
2° | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3
2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
```

### flemish-vlarem-ii-1995 p-e50cdda28c7dbd3483c85b83 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | 1 | W | B | M2
2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
1° | als een nieuwe of extra hoeveelheid water:
a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | 2 | W | N
b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | 1 | W | B | M2
2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | 1 | W | B | M2
Art. Rubriek 57 tot 63. (vanaf 2026-11-03)
57. | Vliegvelden
57.1. | terreinen voor vliegvelden met een start- en landingsbaan: Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “aerodrome”)
1° | van minder dan 800 meter | 2 | G | | | A
2° | van ten minste 800 meter | 1 | G | B | M2 | A
57.2. | terreinen voor opstijg- of landingsplaats voor uitsluitend ultralichte motorluchtvaartuigen (ULM's), zoals gedefinieerd in het koninklijk besluit van 25 mei 1999 tot vaststelling der bijzondere voorwaarden opgelegd voor de toelating tot het luchtverkeer van ULM's | 2 | G
57.3. | terreinen voor opstijg- of landingsplaats voor uitsluitend zweefluchtvaartuigen zonder motor | 3
57.4. | helihavens Voor de toepassing van deze rubriek wordt onder helihavens verstaan terreinen of plaatsen op constructies die niet alleen occasioneel gebruikt worden voor de aankomst, het vertrek en de verplaatsing van helikopters. Als afwisselend of opeenvolgend percelen die, al dan niet aan elkaar grenzend, in elkaars nabijheid zijn gelegen, worden gebruikt, worden die als één terrein beschouwd. Onder het toepassingsgebied van deze rubriek vallen in ieder geval de helihavens die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “helistation”). | 2 | G
58. | Crematoria en andere lijkbezorging
1° crematoria | 1 | G | N
2° Alkalische hydrolyse | 1 | | N
59. | Activiteiten die gebruikmaken van organische oplosmiddelen De in deze rubriek vermelde activiteiten omvatten de reiniging van de procesapparatuur, maar niet de reiniging van de producten, tenzij andersluidende vermeldingen zijn opgenomen.
59.1. | drukken een activiteit waarbij tekst of afbeeldingen worden gereproduceerd door met behulp van een beelddrager inkt op ongeacht welk soort oppervlak aan te brengen. Hieronder vallen ook daarmee samenhangende lak-, coating- en lamineertechnieken.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-189406a7-bc38-4f11-a484-00abfcd5bf3d)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-600883dd85b882527207f3e8 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 4.1.9.1. (vanaf 2017-02-23)
De bepalingen van deze afdeling zijn getroffen in uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Zij zijn van toepassing op de inrichtingen die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-2a1e70f94722b5347f742966 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
d) een beschrijving van de aan de werknemers verstrekte informatie;
e) de informatie die nodig is om de bevoegde overheid in staat te stellen om de nodige rampenplannen voor gebruik buiten de installatie op te stellen;
7. een uitgebreide evaluatie van de risico’s voor de menselijke gezondheid en het milieu van het voorgestelde ingeperkte gebruik.
BIJLAGE 2. (vanaf 2017-02-23)
Bijlage 2. Lozing van verontreinigende stoffen, prioritaire stoffen en gevaarlijke stoffen
Bijlage 2A INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
BIJLAGE 2A
INDICATIEVE LIJST VAN DE BELANGRIJKSTE VERONTREINIGENDE STOFFEN IN AFVALWATER
(Bijlage VIII bij de EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen in suspensie
11) | stoffen die bijdragen tot de eutrofiëring (namelijk nitraten en fosfaten)
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
12) | stoffen die een ongunstige invloed uitoefenen op de zuurstofbalans (en die kunnen worden gemeten met behulp van parameters zoals BZV en CZV)
Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER
2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER (EG-richtlijn 2000/60/EG van 23 oktober 2000):
Lijst I - Families en groepen van stoffen
Lijst I omvat de afzonderlijke stoffen van de onderstaande families of groepen van stoffen, met uitzondering van de stoffen die, gezien het geringe risico van toxiciteit, persistentie en bioaccumulatie, niet geschikt voor lijst I worden geacht.
Dergelijke stoffen die, gezien de toxiciteit, de persistentie en de bioaccumulatie, geschikt zijn voor lijst II, moeten op die lijst worden opgenomen.
1. | organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan
2. | organische fosforverbindingen
3. | organische tinverbindingen
4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben
5. | kwik en kwikverbindingen
6. | cadmium en cadmiumverbindingen
7. | minerale oliën en koolwaterstoffen
8. | cyaniden
Lijst II - Families en groepen van stoffen
Lijst II omvat afzonderlijke stoffen en categorieën van stoffen van de onderstaande families en groepen van stoffen die een schadelijke werking op het grondwater zouden kunnen hebben.
1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood 6. | selenium 7. | arsenicum 8. | antimoon 9 | molybdeen 10. | titaan 11. | tin 12. | barium 13 | beryllium 14. | borium 15. | uranium 16. | vanadium 17. | kobalt 18. | thallium 19. | tellurium 20. | zilver
2. | biociden en derivaten daarvan, die niet in lijst I vermeld zijn
3. | stoffen met een schadelijke werking op de smaak of de geur van het grondwater, alsook verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan, en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. | organische siliciumverbindingen die toxisch of persistent zijn, en stoffen waaruit dergelijke verbindingen in het water kunnen ontstaan, met uitzondering van de stoffen die biologisch onschadelijk zijn of die in het water snel worden omgezet in onschadelijke stoffen
```

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
5. | anorganische fosforverbindingen en elementair fosfor
6. | fluoriden
7. | ammoniak en nitrieten
Bijlage 2C LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
BIJLAGE 2C.
LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
(EG-richtlijn 2000/60/EG van 23 oktober 2000)
Lijst I. Families en groepen van stoffen
Lijst I omvat sommige afzonderlijke stoffen die deel uitmaken van de volgende families en groepen van stoffen die in hoofdzaak moeten worden gekozen op basis van hun toxiciteit, persistentie en bioaccumulatie, met uitzondering van de stoffen die biologisch onschadelijk zijn of die snel worden omgezet in biologisch onschadelijke stoffen:
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen die rechtstreeks of onrechtstreeks schadelijk kunnen zijn voor de gezondheid van de mens, van de flora of de fauna
Lijst II. Bij naam genoemde gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-793d3fd5fc485f34c5110bdd (cited by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit.
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-1aaf857a-b5fc-42b4-83ee-c061ed9a39ae)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarel-2010 p-8f738a2e8fa9d17bc400da3b (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
3.2.3. Projectbeheer. Management van technologische innovaties en van R&D-activiteiten vanuit een anticiperend milieuperspectief
3.2.4. [...]
3.3. Sociale en communicatieve facetten
3.3.1. Interne en externe communicatie en rapportage over milieu-aangelegenheden. Overleg binnen het Comité voor Preventie en Bescherming op het Werk. Samenwerking en afstemming tussen de milieucoördinator en de veiligheidschef. Externe communicatie en conflictbehandeling.
3.3.2. Het stimuleren van preventieve gedragsveranderingen en van « good housekeeping »-praktijken in organisaties. Het organiseren van opleidings- en vormingsactiviteiten voor het personeel.
3.4. Methodologische facetten
3.4.1. Milieueffectrapportage. Bepalen van de milieueffectrapportageplicht.
3.4.2. Veiligheidsrapportering en risicoanalysetechnieken vanuit het perspectief van de interne en externe veiligheid. Bepalen van de Seveso-plicht.
3.4.3. [...]
3.4.4. Het raadplegen van gegevensbestanden en informatiebronnen over industrieel milieubeheer
3° De cursus wordt afgesloten met een examen en met een eindwerk binnen het programma van de opleiding.
Een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator eerste niveau moet zich onderscheiden van een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator tweede niveau op basis van:
- de mate waarin het behandelde onderwerp wetenschappelijk is onderbouwd;
- de mate waarin het eindwerk over een zekere diepgang beschikt.
Voor de aanvullende vorming voor milieucoördinator tweede niveau wordt een eerder technische benadering van het onderwerp verwacht.
Een persoon die slaagt voor de aanvullende vorming, krijgt een getuigschrift van de aanvullende vorming voor milieucoördinatoren voor het overeenstemmende niveau.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarel-2010 p-092a2bc275e1c228fb9e8f81 (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART. 53/6. (vanaf 2027-01-01)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen. De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-880b45f9edff0c1fba40ae8a (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART. 4. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-256b709a51b33a30e8f1e701 (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 70. (vanaf 2025-01-01)
Bijlage 5.17.7 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt vervangen door de bijlage die als bijlage 3 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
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

