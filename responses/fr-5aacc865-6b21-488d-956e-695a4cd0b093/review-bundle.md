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
  "seconds": 33.4,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-37e9d586-bb62-4535-84c5-998610ba3c5e

- inputSha256: `c72b3d06f1481d5cdfc8d98b2dd4bde89ee9ec52f180538c9cc165517c69500c`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-32e33dc16e3d55ae29dc54c0 (cited), flemish-permit-free-acts-decree-2010-07-16/p-f4fca4e60d9b76ab34f1a436 (cited), flemish-permit-free-acts-decree-2010-07-16/p-7586c4a72d68980d67d91330 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-government-decree-2015/p-7ca809d0683194046d32f895 (context), flemish-permit-government-decree-2015/p-c0164bf024c85d4d3b0c00c9 (cited), flemish-permit-government-decree-2015/p-f9552c33c2fc2862b760b576 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-e5f92665e9bd4c39ee58ae73 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b41d391572d3f468a95d5425 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-fff6dbcbbd1b6f0504f76b6b (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-f5e1dfb8ffe3504d59ace167 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b64ca42d38b6b67f6895f3df (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-cc44b9d31c668224be67d042 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37e9d586-bb62-4535-84c5-998610ba3c5e","kind":"exception","title":"Permit-free acts decree of 16 July 2010, arts. 1.2 to 1.6 (Justel text updated to 26 November 2026): the exemptions apply without prejudice to other rules, in particular on protected monuments, town- and villagescapes, cultural-historical landscapes, archaeological sites and archaeology; only insofar as the acts do not conflict with the prescriptions and express permit conditions named in art. 1.3 (regional, provincial or municipal urban-development regulations and the express conditions of environmental permits for urban-development acts, as the Codex Vlaanderen text and both amending decrees read; the Justel consolidation misplaces the 2015 replacement), nor with municipal spatial implementation plans, special plans of aanleg or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code; they never apply to acts requiring an EIA, appropriate assessment or mobility study, nor to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and their bed), servitude zones along ditches of general interest or delineated riparian zones, unless carried out by, on behalf of or with the approval or authorisation of the manager of the watercourse or ditch or concerning demolition under chapter 13","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-32e33dc16e3d55ae29dc54c0","quote":"Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f4fca4e60d9b76ab34f1a436","quote":"Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a1b569eaf483168d9cd65c91","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:\n1� een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;\n2� de erfdienstbaarheidszone langs grachten van algemeen belang"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"3� een afgebakende oeverzone"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0164bf024c85d4d3b0c00c9","versionId":"1284443","versionStart":"2017-02-23","quote":"In artikel 1.3 van hetzelfde besluit worden de woorden \"stedenbouwkundige vergunningen\" vervangen door de woorden \"omgevingsvergunningen voor stedenbouwkundige handelingen\"."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b41d391572d3f468a95d5425","versionId":"1299003","versionStart":"2016-09-29","quote":"In artikel 1.3 van hetzelfde besluit wordt tussen de woorden \"de voorschriften van\" en de woorden \"stedenbouwkundige verordeningen\" de woorden \"gewestelijke, provinciale of gemeentelijke\" ingevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b64ca42d38b6b67f6895f3df","versionId":"1298999","versionStart":"2016-09-29","quote":"(zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale)"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening."}],"actor":{"text":"Anyone relying on an exemption of the decree (building owner, contractor) for urban-development acts in Flanders.","evidenceIds":["e1","e4"]},"action":{"text":"Can rely on an exemption only within these general limits; outside them, a permit or other authorisation may still be needed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Other rules still apply, in particular heritage permissions (protected monuments, townscapes, landscapes, archaeological sites) and archaeology rules.","evidenceIds":["e1"]},{"text":"The acts must not conflict with the prescriptions of regional, provincial or municipal urban-development regulations (stedenbouwkundige verordeningen), nor with the express conditions of environmental permits for urban-development acts. This is the wording of the Codex Vlaanderen text (version from 23 February 2017) and follows from the two amending articles: art. 2 of the decree of 15 July 2016 inserts \"gewestelijke, provinciale of gemeentelijke\" before \"stedenbouwkundige verordeningen\" (its explanatory report: not only municipal but also regional and provincial regulations must be respected), and art. 664 of the decree of 27 November 2015 replaces \"stedenbouwkundige vergunningen\" by \"omgevingsvergunningen voor stedenbouwkundige handelingen\". The Justel consolidation instead shows the 2015 replacement in place of \"stedenbouwkundige verordeningen\" and keeps \"stedenbouwkundige vergunningen\" at the end; it departs from both amending instruments.","evidenceIds":["e2","e9","e10","e11","e12"]},{"text":"The acts must not conflict with municipal spatial implementation plans, special plans of aanleg, or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land (omgevingsvergunningen voor het verkavelen van gronden) less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code.","evidenceIds":["e3","e13"]}],"exceptions":[{"text":"The decree does not apply to acts for which an EIA, an appropriate assessment or a mobility study must be drawn up.","evidenceIds":["e4"]},{"text":"The decree does not apply to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and in their bed), in servitude zones along ditches of general interest or in delineated riparian zones.","evidenceIds":["e5","e6"]},{"text":"It does apply there to acts carried out by, on behalf of or with the approval or authorisation of the watercourse or ditch manager, and to demolition under chapter 13.","evidenceIds":["e7"]}],"timing":[{"text":"The current wording of art. 1.6 dates from an amendment in force on 1 January 2025.","evidenceIds":["e8"]}],"quantities":[{"text":"Five-metre strip along classified watercourses; subdivision permits less than fifteen years old.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Arts. 1.2, 1.3 and 1.4 (p-32e33dc16e3d55ae29dc54c0, p-f4fca4e60d9b76ab34f1a436, p-7586c4a72d68980d67d91330) are outside this batch and cited as context; art. 1.2 shows one amendment with entry into force 'onbepaald'.","The VCRO provisions referred to (arts. 4.2.3, 4.4.1, § 3) and the Integrated Water Policy Decree definitions were not read.","Art. 1.3 settled on 10 December 2026: the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, p-03c47f66de1acf65fdf8a19a), art. 2 of the amending decree of 15 July 2016 (flemish-permit-free-acts-amendment-decree-2016-07-15, p-b41d391572d3f468a95d5425, with its report p-b64ca42d38b6b67f6895f3df) and art. 664 of the decree of 27 November 2015 agree; the Justel wording (p-f4fca4e60d9b76ab34f1a436) is an error of that consolidation and is not followed. Arts. 1.2 and 1.4 to 1.6 read the same in both consolidations.","This is the companion proposition on arts. 1.2 to 1.6 that the other propositions on this decree refer to.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), the art. 1.4 condition now names both kinds of subdivision permit and the municipal list of art. 4.4.1, § 3, VCRO (e13), and the title names the manager of the watercourse or ditch, as art. 1.6, second paragraph, reads. The art. 1.3 conclusion is unchanged. The general limits stay in this one companion record, which the other records of this decree cite."]}
```

## lk-44311a43-16ed-4519-bd6e-ccdd6460d09f

- inputSha256: `7320403ffc4cf425d869c2b1a3f3b139de6c22a6ad7ed34c7751f601e3acaa11`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","kind":"exception","title":"Permit-free acts decree art. 2.1, 5° to 11°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no urban-development permit is needed for fences up to 2 m in side and rear garden, gates and open fences up to 2 m, closed fences up to 1 m in the front garden, non-covered constructions in side and rear garden at least 1 m from the boundary (or against an existing party wall) up to 80 m² in total including existing ones (from 1 March 2026 this item does not cover above-ground parts of heat pumps and air conditioners, which art. 2.1, 8°/1, governs; a swimming-pool overflow may be connected to the sewer), the strictly necessary access and driveway in the front garden, small garden constructions, and detached outbuildings not for residence (including carports) at least 3 m from the boundaries in the side garden or 1 m in the rear garden, up to 40 m² in total per property including all existing detached outbuildings, and 3.5 m high ('property' includes adjoining cadastral parcels of the same owner); rainwater from these surfaces and buildings must not be drained off the property; items 5°, 8°, 9° and 11° must be carried out entirely within 30 m of the dwelling (not items 6°, 7° and 10°); items 8° and 11° are not exempt in spatially vulnerable areas other than park areas","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"5� afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;\n6� [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2\n7� gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"8� [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"9� [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"11� van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5� de handelingen, vermeld in art. 2.1, 8�, 11�, 12� en 13� zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"6� niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"10� de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2� er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3� het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"8° open afsluiting : afsluiting in draad of draadgaas;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing fences, terraces, driveways, carports or garden sheds.","evidenceIds":["e1","e5"]},"action":{"text":"May carry out the listed garden works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e5","e8"]},"conditions":[{"text":"Non-covered constructions (no building volume, at most 1.5 m above ground level) in side and rear garden: at least 1 m from the plot boundary or against an existing party wall, total at most 80 m² including existing ones, rainwater not drained off the property; the overflow of a swimming pool may be connected to the sewer.","evidenceIds":["e2","e7","e11"]},{"text":"Front-garden access and driveway: only the strictly necessary, rainwater not drained off the property.","evidenceIds":["e3"]},{"text":"Detached outbuildings not for residence, including carports: at least 3 m from the boundaries in the side garden or 1 m in the rear garden, total at most 40 m² per property including all existing detached outbuildings, at most 3.5 m high, rainwater not drained off the property; in the rear garden they may also stand on or against the plot boundary if built against an existing party wall that is not changed.","evidenceIds":["e4","e5","e9"]},{"text":"Items 5° (fences in side and rear garden), 8° (non-covered constructions), 9° (front-garden access and driveway) and 11° (detached outbuildings) are carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°); this radius does not apply to items 6°, 7° and 10°.","evidenceIds":["e14"]},{"text":"Items 8° and 11° are not exempt in spatially vulnerable areas, except park areas.","evidenceIds":["e6"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e10"]},{"text":"Definitions of art. 1.1: an open fence (item 6°) is a fence of wire or wire mesh; the property (goed) is the cadastral parcel or parcels concerned, and adjoining cadastral parcels with the same owner count as part of it (relevant to the 40 m² total of item 11°).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"The driveway exemption does not cover covering or piping ditches and watercourses, except a road ditch (baangracht) under art. 12/1.3.","evidenceIds":["e3"]},{"text":"Item 8° does not cover the placement of above-ground parts of heat pumps and air conditioners; these fall under art. 2.1, 8°/1 (at least 2 m from the boundary, see lk-35b1e930-5f1d-48d5-9bd7-472391689055).","evidenceIds":["e11","e12"]}],"timing":[{"text":"The heat-pump and air-conditioner exclusion in item 8° applies from 1 March 2026 (art. 2, 5°, of the decree of 6 February 2026); the swimming-pool overflow sentence dates from the amendment in force on 24 August 2024, according to the Justel footnotes.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Fences up to 2 m (side and rear garden, gates and open fences) and closed fences up to 1 m in the front garden; 80 m² non-covered constructions; 40 m² and 3.5 m for outbuildings; distances of 1 m and 3 m.","evidenceIds":["e1","e2","e4","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","'Spatially vulnerable area' is defined outside this decree (VCRO) and was not read. The definition of non-covered constructions is taken from art. 1.1, 6° (p-cc97b77cfc8a04a3df02d513).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against art. 2.1, 8°, art. 2.2, 1°, art. 1.1, 4° and 8°, and art. 2, 5°, of the decree of 6 February 2026: added the heat-pump and air-conditioner exclusion of item 8° (from 1 March 2026), the swimming-pool overflow sentence, the 30 m radius of art. 2.2, 1°, as a condition for items 5°, 8°, 9° and 11°, the existing outbuildings in the 40 m² total, and the definitions of open fence and property. The garden items are kept together in this record; they share the actor, the dwelling and the art. 2.2 conditions, and the item-specific conditions are stated per item."]}
```

## lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee

- inputSha256: `5d3d19e64dc14d2d79b9d81438fa8fd1f2ed30ee8532ec64c7615cfb0ade9537`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (context), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (cited), flemish-permit-free-acts-decree-2010-07-16/p-415c8a8feaa7de46905f3b29 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee","kind":"exception","title":"Permit-free acts decree art. 7.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for the temporary placement of constructions other than advertising devices if, on the same property (adjoining cadastral parcels of the same owner count as one property), a maximum of four periods of thirty consecutive days per calendar year is not exceeded (each period starts on the first day of placement and periods do not overlap), the placement is not in a spatially vulnerable area other than a park area, it does not jeopardise the general zoning of the area, and it involves no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"1� [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"2� de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;\n3� de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;\n4� de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>\n(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>\n(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>"}],"actor":{"text":"Anyone temporarily placing constructions (for example a tent, stand or temporary unit) on a property, including a company setting up for an event or short job.","evidenceIds":["e1"]},"action":{"text":"May place temporary constructions, except advertising devices, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1"]},"conditions":[{"text":"Not in a spatially vulnerable area (except park area); not jeopardising the general zoning of the area; no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies.","evidenceIds":["e3"]},{"text":"'The same property' (hetzelfde goed) is the cadastral parcel or parcels concerned (or, without cadastral number, the land concerned); adjoining cadastral parcels with the same owner count as part of the property (art. 1.1, 4°).","evidenceIds":["e2","e4"]}],"timing":[{"text":"At most four periods of thirty consecutive days per calendar year on the same property; each period starts on the first day of placement even if removed earlier; periods may follow each other but do not overlap.","evidenceIds":["e2"]},{"text":"According to the Justel footnotes, art. 7.2 was inserted by an amendment in force on 28 February 2014, the current wording of 1° (four periods of thirty consecutive days) dates from 29 September 2016 and the term 'omgevingsvergunning voor stedenbouwkundige handelingen' from 23 February 2017. The earlier wording of 1° was not reconstructed.","evidenceIds":["e5"]}],"quantities":[{"text":"Four periods of thirty days per calendar year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Temporary acts needed to carry out permitted, notified or exempt works, and movable constructions during renovation or rebuilding, fall under art. 7.1 (companion proposition lk-ee178905-8769-4ce3-8812-a3e4156cf2e5), not under this article; art. 7.3 (temporary change of the main function of an existing building) is a separate exemption not stated here. The Council of State advice of 4 May 2010 (in this source, not normative) called the zoning condition of the draft art. 7.2, 3°, vague.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 1.1, 4°, 7.1, 7.2 and 7.3: added the definition of property from art. 1.1, 4° (adjoining parcels of the same owner count together), the amendment dates that the Justel footnotes give for art. 7.2, and the distinction from arts. 7.1 and 7.3. The four conditions of art. 7.2 are unchanged."]}
```

## lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6

- inputSha256: `8dc3f25a5460d6a1b947cefe30d1184df37086ebad955af9feabd875d17cd4ce`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (context), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (cited), flemish-permit-free-acts-decree-2010-07-16/p-8e12af729958e11f0e97f1e9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6","kind":"exception","title":"Permit-free acts decree art. 12.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for telecommunication transmitting and receiving installations placed entirely inside existing buildings or constructions (where applicable behind radio-transparent materials that look like the existing ones), on the outside of existing buildings in the façade colour or a neutral colour without rising above them, on an existing building in an industrial area with a supporting structure of at most 5 m above the building and the accompanying technical installation housed in the building, underground or on the roof, on a permitted pylon or mast without increasing its height, on an existing permitted high-voltage pylon raising it by at most 5 m with the accompanying technical installation underground or immediately adjoining the pylon and at most 30 m³ per public telecom operator, on existing lighting poles on public domain up to 5 m above the luminaire, for stability and safety of existing installations, ground-based installations up to 5 m high with their underground constructions and an above-ground volume per public operator of 3, 5 or 10 m³ where the highest antenna is lower than 15, 25 or 35 m and 30 m³ where it is higher than 35 m, and installations on public domain of at most 30 m³ per public operator and 5 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"1� de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"2� [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1\n3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"4� de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;\n5� de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"6� de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;\n7� de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1\n[3 9� de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"In voorkomend geval wordt de zend- en ontvangstinstallatie geplaatst achter materialen die er hetzelfde uitzien als de bestaande materialen, maar die radiogolven doorlaten;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"De bijbehorende technische installatie wordt ondergebracht in het gebouw, ondergronds of op het dak;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"5° de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt en de bijbehorende technische installatie ondergronds geplaatst wordt of onmiddellijk aansluit bij de pyloon [3 , met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"b) vijf kubieke meter als het hoogste punt van de hoogste antenne lager is dan 25 meter boven het maaiveld;\nc) tien kubieke meter als het hoogste punt van de hoogste antenne lager is dan 35 meter boven het maaiveld;"}],"actor":{"text":"Telecom operators and the installers placing transmitting and receiving installations.","evidenceIds":["e1","e2"]},"action":{"text":"May place telecom transmitting and receiving installations in the listed situations without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"Inside existing buildings or constructions: the complete installation is placed inside; where applicable, it is placed behind materials that look like the existing materials but let radio waves through.","evidenceIds":["e1","e8"]},{"text":"Outside existing buildings: in the façade colour or a neutral colour, not above the building; on industrial-area buildings: supporting structure at most 5 m above the building and the accompanying technical installation housed in the building, underground or on the roof; on permitted masts: no height increase; on high-voltage pylons: at most 5 m higher, with the accompanying technical installation underground or immediately adjoining the pylon and at most 30 m³ per public telecom operator.","evidenceIds":["e2","e3","e9","e10"]},{"text":"Lighting poles on public domain: at most 5 m above the luminaire or existing infrastructure.","evidenceIds":["e4"]}],"quantities":[{"text":"Ground-based installations (item 8°) at most 5 m high, with their underground constructions, and a maximum above-ground volume per public telecom operator of 3 m³ if the highest point of the highest antenna is lower than 15 m above ground level, 5 m³ if lower than 25 m, 10 m³ if lower than 35 m and 30 m³ if higher than 35 m. The text gives no volume for a highest antenna of exactly 35 m; this boundary is left open and is not interpolated.","evidenceIds":["e7","e5","e11","e6"]},{"text":"Public domain (item 9°): at most 30 m³ per public telecom operator and 5 m high; high-voltage pylons (item 5°): at most 5 m height increase and 30 m³ per public telecom operator for the technical installation.","evidenceIds":["e6","e10"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Radiation standards for transmitting antennas (VLAREM II part 6) and any environmental permit for the installation's operation were not researched. Art. 11.9 (no exemption for acts on annex 1 of the EIA decree) is stated for arts. 11.1 to 11.8 only and is not applied to art. 12.1; the general art. 1.5 limit on acts needing an EIA does apply (companion proposition).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against art. 12.1: added the radio-transparent look-alike materials of item 1°, the technical-installation conditions of items 3° and 5° with the 30 m³ cap per operator in item 5°, the 5 and 10 m³ steps of item 8°, b) and c), the per-operator qualifier of item 9°, and the open boundary at exactly 35 m. The items stay in one record; they share the actor, the installation type and the article."]}
```

## lk-c2687d0a-492a-4e32-97b2-782ba483e9da

- inputSha256: `5097857cdfbf3d5e1d72250decbbb95db62304cb2f4fae4e978fbd99c070aa82`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-477e9be3f82bd2897ab5a1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-f52c36f1694baf6daa770830 (cited), flemish-permit-free-acts-decree-2010-07-16/p-0b1acf7eddd53505303ef8b3 (cited), flemish-permit-free-acts-decree-2010-07-16/p-aa137cd6d2f0c5231ed05703 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-1b0e006bf276bf16a4b3df62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2687d0a-492a-4e32-97b2-782ba483e9da","kind":"exception","title":"Permit-free acts decree arts. 8.1 and 8.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for re-arranging, in line with their function, listed sites such as public cemeteries, parks, recreation and sports grounds, public railway domain if the number of tracks is not increased or tracks are re-arranged within existing track bundles, public carpool and park-and-ride car parks and Hoppin points, water-treatment sites and sites with installations for producing, transporting and distributing drinking water, electricity or natural gas, airports if the runway is not changed and motorway service areas, if no covered constructions over 100 m² or buildings over 40 m² are erected; only if the existing sites, buildings and pavements are mainly permitted, the site is not extended and existing buffer and green zones are kept, there is no permit-bound change of function, no demolition of buildings except under chapter 13, no spatially vulnerable area other than parks, no deforestation, significant relief change or change of water bodies, and rainwater falling on the buildings, constructions and pavements is not drained off the site; the 100 m² and 40 m² limits apply from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"6� terreinen voor waterzuivering, met inbegrip van de installaties;\n7� terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"1� de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;\n2� het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;\n3� er wordt geen vergunningsplichtige functiewijziging uitgevoerd;\n4� [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;\n5� de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;\n6� de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.\n7� [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"1� openbare begraafplaatsen,\n2� openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;\n3� al dan niet openbare terreinen voor recreatie;\n4� [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;\n[3 4� /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3\n5� sportterreinen;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;\n[1 9° dienstenzones langs autosnelwegen.]1"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-c76b5aa119c5162bef01dd2b","versionId":"1539342","versionStart":"2026-03-01","quote":"1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;"}],"actor":{"text":"Manager or owner of the listed sites (for example a utility, water-treatment or sports site) and the contractor re-arranging it.","evidenceIds":["e1","e2"]},"action":{"text":"May re-arrange the site in line with its function without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e5"]},"conditions":[{"text":"No covered constructions over 100 m² and no buildings over 40 m²; the re-arrangement is proper to the site's function.","evidenceIds":["e1"]},{"text":"Existing sites, buildings, constructions and pavements mainly permitted or deemed permitted; site not extended; existing buffer and green zones kept; no permit-bound change of function; no demolition of buildings except under chapter 13; not in a spatially vulnerable area other than parks; no deforestation, significant relief change or change of water bodies; rainwater falling on the buildings, constructions and pavements not drained off the site.","evidenceIds":["e3"]},{"text":"Site-specific qualifications of art. 8.1: public railway domain only if the number of tracks is not increased or the tracks are re-arranged within existing track bundles; airports only if the take-off or landing runway is not changed. The listed site categories are exhaustive: public cemeteries; public parks, green zones and publicly accessible zoos; recreation grounds; public railway domain; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites; sites with installations for drinking water, electricity or natural gas; airports; motorway service areas.","evidenceIds":["e5","e2","e6"]}],"timing":[{"text":"The buffer-zone wording of art. 8.2, 2°, dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]},{"text":"The limits of 100 m² for covered constructions and 40 m² for buildings in the opening words of art. 8.1, and the current wording of item 4°, apply from 1 March 2026 (art. 16 of the decree of 6 February 2026); before, the opening words read 'geen gebouwen' (no buildings).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Covered constructions up to 100 m², buildings up to 40 m².","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 8.1 (p-f52c36f1694baf6daa770830) is outside this batch's assigned passages and is cited as context for its conditions in art. 8.2. Whether a given site falls within a listed category (for example 'sites with installations for the production, transport and distribution of drinking water, electricity or natural gas') is a question of fact; the categories are not to be extended to other utility or sports sites.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against arts. 8.1 and 8.2 and art. 16 of the decree of 6 February 2026: restored the railway alternative (re-arrangement within existing track bundles), Hoppin points, the airport runway condition and motorway service areas, the rainwater wording of art. 8.2, 7°, and the 1 March 2026 date of the 100 m² / 40 m² limits and of item 4°."]}
```

## lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf

- inputSha256: `37ddd9eeb9e73b58274e86b741dbc168c8f926ee42a460585ba1c36572451bd0`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","kind":"exception","title":"Permit-free acts decree art. 6.1 (Justel text updated to 26 November 2026): no urban-development permit is needed to fell tall trees (trunk circumference of one metre at one metre above ground) that are not part of a forest, lie in a residential, agricultural or industrial area in the broad sense (not a residential-park area), within 15 m of the permitted dwelling or permitted farm or business buildings and not on public domain; nor for single trees or a few trees in a row felled because of acute danger to buildings or third parties of falling over, after prior written consent of the mayor; nor for felling tall trees where the felling is included as an activity in a management plan or vision approved under environmental and nature legislation, trees in agroforestry systems on agricultural land whose registration via the combined application and planting took place after 1 June 2012, and, for trees not part of a forest, felling by or at the request of the pipeline or network operator in the protected zones of pipelines and the safety strips of high-voltage lines, felling by or at the request of the railway manager where the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018, and felling on public domain with replanting nearby in the next planting season","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"1� het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :\na) ze maken geen deel uit van een bos;\nb) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;\nc) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;\n[3 d) ze liggen niet op openbaar domein;]3"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"2� het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"5� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:\na) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;\nb) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;\nc) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"7� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van ��n meter boven het maaiveld een stamomtrek van ��n meter heeft.]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>\n(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of the land and the contractor or landscaper felling trees (for pipeline and high-voltage strips: the network operator or someone at its request).","evidenceIds":["e1","e3"]},"action":{"text":"May fell the listed tall trees without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"General case: not part of a forest; in a residential, agricultural or industrial area in the broad sense and not in a residential-park area; within 15 m of the permitted dwelling or farm or business buildings; not on public domain.","evidenceIds":["e1"]},{"text":"Acute danger: single trees or a few trees in a row at acute risk of falling on buildings or third parties, only after prior written consent of the mayor.","evidenceIds":["e2"]},{"text":"Management plans: the trees are on land with a management plan or management vision approved by the competent authority or administration under environmental and nature legislation, and the felling is included as an activity in that plan or vision.","evidenceIds":["e6"]},{"text":"Agroforestry: the trees are part of a land-use system combining tree growing with agriculture on the same land, on a parcel of agricultural land within art. 2, 12°, of the decree of 22 December 2006, and both the registration via the combined application (verzamelaanvraag) and the planting took place after 1 June 2012.","evidenceIds":["e7"]},{"text":"Pipelines and high-voltage lines: trees not part of a forest, felled by or at the request of the pipeline or network operator, in the protected or reserved zone on either side of existing underground gas or liquid transport installations, in the 25 m safety strip on either side of existing overhead high-voltage lines or in the 5 m safety strip on either side of existing underground high-voltage lines.","evidenceIds":["e3"]},{"text":"Railway: trees not part of a forest, felled by or at the request of the railway manager, where the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018.","evidenceIds":["e8"]},{"text":"Public domain: trees not part of a forest, only with replanting in the immediate surroundings in the next planting season.","evidenceIds":["e4"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree and the wording of item 6° date from the amendment in force on 24 August 2024, and the acute-danger wording of item 2° ('voor gebouwen of voor derden door het risico op omvallen van de boom of bomen') from art. 12 of the decree of 6 February 2026, in force on 1 March 2026.","evidenceIds":["e9","e2","e5","e8"]}],"quantities":[{"text":"Tall tree: trunk circumference of one metre at one metre above ground level; 15 m radius; safety strips of 25 m and 5 m.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest, the Railway Police Act and municipal tree regulations were not researched and may still apply. The seven items are separate cases with their own conditions; none of them is a general felling exemption.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and a blind Opus review (claude-w25-rev-b), verified against art. 6.1 and its footnotes (p-b230a92c460bcded3c909a33): items 3°, 4° and 6° are now stated with their conditions, the not-part-of-a-forest requirement is stated for items 5° to 7°, the dates of the 2024 and 2026 wording are added, and the stale note that footnotes (4) and (5) are not archived is replaced. The cases stay in one record with a condition per case; they share the actor and the article."]}
```

## lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93

- inputSha256: `2bedb5ae6bebfaf33bb51ccf9882a7d77e06315bf4e7fa543f567d01e3f1292c`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (cited), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","kind":"exception","title":"Permit-free acts decree art. 10 (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no urban-development permit is needed for pavements whose total additional area of spatially related acts is 300 m² or less with a relief change of less than 50 cm, changing an existing pavement (not replacing a permeable by an impermeable one), raised crossings and speed bumps within the existing paved width, customary underground constructions and connections such as drinking-water, rainwater, waste-water, electricity, natural-gas, heating and cooling network lines and other utilities, customary appurtenances, covered cycle sheds with a total area of at most 100 m² and at most 5 m high with on-site infiltration of rainwater, urgent water-management works, electric charging infrastructure (not buildings), weirs and other measures slowing run-off in non-navigable watercourses and ditches on behalf of or with the approval or authorisation of the watercourse manager, solar panels and their accessories on the verge or slope of motorways or railways, less than 30 m from the edge of the road surfacing or the rail, by, on behalf of or with consent of the road manager, outside spatially vulnerable areas, and replacement of bridges, tunnels and comparable constructions by manifestly the same constructions for safety reasons or to increase load capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"1� de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reli�fwijziging van minder dan 50 cm;\n2� [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;\n3� de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;\n4� gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;\n5� gebruikelijke aanhorigheden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"6� [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"8� waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[5 13� de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;\n14� de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[6 15� de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;\n16� de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6."},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d8980cd901f08830c10c119d","quote":"(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>\n(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Road, utility and civil-engineering contractors and the public managers on whose behalf they work on public domain.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works on public domain without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Pavements: total additional area of the spatially related acts 300 m² or less and relief change below 50 cm.","evidenceIds":["e2"]},{"text":"Covered cycle sheds: total area at most 100 m², height at most 5 m, and the rainwater falling on them infiltrates into the soil on site.","evidenceIds":["e3"]},{"text":"Weirs and other measures slowing run-off: only in non-navigable watercourses and ditches, on behalf of or with the approval or authorisation of the watercourse manager. Solar panels and their accessories: on public domain, on the verge or slope of motorways or railways, less than 30 m from the edge of the road surfacing or the rail, by, on behalf of or with consent of the road manager.","evidenceIds":["e5","e6"]},{"text":"Replacement of bridges, tunnels and comparable constructions: only by manifestly the same constructions and for safety reasons or to increase load capacity.","evidenceIds":["e6"]}],"exceptions":[{"text":"Changing an existing pavement is not exempt where a permeable pavement is replaced by an impermeable one.","evidenceIds":["e2"]},{"text":"Charging infrastructure excludes buildings; solar panels on verges are not exempt in spatially vulnerable areas.","evidenceIds":["e5","e6"]}],"timing":[{"text":"According to the Justel footnotes, the wording marked (5) (in items 1°, 2°, 4°, 7°, 13° and 14°) dates from the amendment in force on 1 January 2025, and the wording marked (6) (in items 6°, 7°, 10°, 15° and 16°) from art. 20 of the decree of 6 February 2026, in force on 1 March 2026. Earlier wording was not reconstructed.","evidenceIds":["e7","e2","e3","e5","e6"]}],"quantities":[{"text":"300 m² of total additional pavement and a relief change of less than 50 cm; cycle sheds at most 100 m² in total and 5 m high; solar panels less than 30 m (strictly) from the edge of the road surfacing or the rail.","evidenceIds":["e2","e3","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Items 7°, 9° to 12° (water bodies and banks, beach and dune works, terraces, fauna provisions, waste containers) were read but are not part of this record. The footnotes of art. 10 are in the following passage (p-d8980cd901f08830c10c119d).","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against art. 10 and its footnotes: the solar-panel distance is now strictly less than 30 m from the edge of the road surfacing or the rail and covers accessories on verges or slopes, the cycle-shed area is a total, the weir exemption is limited to non-navigable watercourses and ditches, and the replacement item requires manifestly the same constructions; the amendment dates are added. The public-domain items stay in one record; they share the actor, the place (public domain) and the article, and their conditions are stated per item."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
15° [5 zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw]5;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
[5 16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan]5.
----------
(1)<BVR 2016-07-15/42, art. 1, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2019-04-26/48, art. 95, 014; Inwerkingtreding : 01-01-2019>
(3)<BVR 2022-11-25/07, art. 17, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2024-06-07/26, art. 1, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 1, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-32e33dc16e3d55ae29dc54c0 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2.
----------
(1)<BVR 2014-01-17/15, art. 1, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 62, 007; Inwerkingtreding : 01-06-2016 (AM 2016-03-25/02, art. 1, 1°)> >
```

### flemish-permit-free-acts-decree-2010-07-16 p-f4fca4e60d9b76ab34f1a436 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen.
----------
(1)<BVR 2016-07-15/42, art. 2, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 664, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-7586c4a72d68980d67d91330 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
----------
(1)<BVR 2016-07-15/42, art. 3, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 665, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 8, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-government-decree-2015 p-7ca809d0683194046d32f895 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In het opschrift van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is worden de volgende wijzigingen aangebracht :
1° tussen de woorden "tot bepaling van" en het woord "handelingen" wordt het woord "stedenbouwkundige" ingevoegd;
2° de woorden "stedenbouwkundige vergunning" worden vervangen door het woord "omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-c0164bf024c85d4d3b0c00c9 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit worden de woorden "stedenbouwkundige vergunningen" vervangen door de woorden "omgevingsvergunningen voor stedenbouwkundige handelingen".
```

### flemish-permit-government-decree-2015 p-f9552c33c2fc2862b760b576 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit worden de woorden "of verkavelingsvergunningen" vervangen door de zinsnede ", verkavelingsvergunningen of omgevingsvergunningen voor het verkavelen van gronden".
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-e5f92665e9bd4c39ee58ae73 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden volgende wijzigingen aangebracht:
1° een punt 2° /1 wordt ingevoegd, dat luidt als volgt:
"2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;";
2° een punt 3° /1 wordt ingevoegd, dat luidt als volgt:
"3° /1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 59 van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid;";
3° in punt 7° wordt tussen de zinsnede "openbaar nut," en de woorden "met telkens" de zinsnede "de onbevaarbare waterlopen," ingevoegd;
4° een punt 8° /1 wordt ingevoegd, dat luidt als volgt:
"8° /1. overstromingsgevoelig gebied: gebied opgenomen in bijlage I van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstantie en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 8 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid;".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b41d391572d3f468a95d5425 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit wordt tussen de woorden "de voorschriften van" en de woorden "stedenbouwkundige verordeningen" de woorden "gewestelijke, provinciale of gemeentelijke" ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-fff6dbcbbd1b6f0504f76b6b (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit wordt de zinsnede ", algemene plannen van aanleg" opgeheven en wordt het woord "verkavelingsvergunningen" vervangen door het woord "verkavelingen".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-f5e1dfb8ffe3504d59ace167 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
VERSLAG AAN DE LEDEN VAN DE VLAAMSE REGERING
Op 16 juli 2010 heeft de Vlaamse Regering het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is (het "Vrijstellingenbesluit), goedgekeurd.
Op dezelfde datum werd ook het Meldingenbesluit goedgekeurd (het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening).
Drie jaar na de inwerkingtreding van het Vrijstellingenbesluit bleek dat er een paar, beperkte, bijsturingen aan dit besluit nodig waren, wat leidde tot het besluit van de Vlaamse Regering van 17 januari 2014 tot wijziging van diverse artikelen van en tot invoeging van artikel 5.2, 8.4 en 8.5 in het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Thans dringen een aantal bijsturingen zich weer op.
Deze wijzigingen hebben ook gevolgen voor het Meldingenbesluit en (in beperkte mate) de gewestelijke verordening hemelwater.
De verslagen die bekendgemaakt werden bij de besluiten van 16 juli 2010 en 17 januari 2014 zijn nog steeds actueel, buiten eventueel verder aangegeven punten.
HOOFDSTUK 1. - Wijzigingen van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is
o Definiëring van de begrippen "afgebakend zeehavengebied" en "overstromingsgevoelig gebied" (art. 1.1, 2° /1 en 8° /1, Vrijstellingenbesluit)
Sommige vrijstellingen gelden enkel in afgebakend zeehavengebied, of onder afwijkende voorwaarden.
Om duidelijk te maken wat moet worden verstaan onder dergelijk gebied, wordt een definitie opgenomen in het Vrijstellingenbesluit.
Dit geldt ook voor handelingen, uitgevoerd in overstromingsgevoelig gebied.
Dit zijn de gebieden die opgenomen zijn in bijlage I van het Watertoetsbesluit. Voor de meest recente gebieden dient hiervoor gekeken te worden naar de recentste bij ministerieel besluit vastgestelde kaarten.
o Uitbreiding van het begrip "openbaar domein" tot onbevaarbare waterlopen en hun aanhorigheden (art. 1.1, 7°, Vrijstellingenbesluit)
De definitie "openbaar domein" wordt uitgebreid naar de onbevaarbare waterlopen. Zodoende is bijvoorbeeld niet enkel oeverversteviging van bevaarbare waterlopen vrijgesteld van vergunning, maar ook de oeverversteviging van kleinere waterlopen.
o Verduidelijking van het begrip "stedenbouwkundige verordeningen" (art. 1.3 Vrijstellingenbesluit)
Hier wordt verduidelijkt dan niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale. Meer bepaald kan hier gedacht worden aan de gewestelijke verordening inzake hemelwaterputten en infiltratievoorzieningen.
Dit impliceert bijvoorbeeld dat als men van vergunning vrijgestelde verhardingen aanlegt, men toch een infiltratievoorziening zal moeten plaatsen als de gewestelijke verordening dit oplegt. Wil men dit niet doen, maar gebruik maken van de afwijkingsregelingen die de gewestelijke verordening voorziet, dan moet men een stedenbouwkundige vergunning (of in de toekomst een omgevingsvergunning voor stedenbouwkundige handelingen) aanvragen.
o Opheffen van algemene plannen van aanleg in art. 1.4 Vrijstellingenbesluit
Aangezien de drie enige algemene plannen van aanleg die in Vlaanderen bestaan (Roeselare, Lochristi en Hoeilaart) een detailleringsgraad hebben die vergelijkbaar is met deze van het gewestplan, is het aangewezen deze APA's op gelijke voet met het gewestplan te behandelen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b64ca42d38b6b67f6895f3df (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Tegelijkertijd wordt een technische rechtzetting doorgevoerd door niet langer te spreken van verkavelingsvergunningen, maar wel van verkavelingen. Op die wijze is het besluit reeds aangepast aan de nieuwe terminologie die in het decreet van 25 april 2014 betreffende de omgevingsvergunning gebruikt wordt.
o Verwijzing naar de decretale uitzonderingsgronden (art. 1.5 Vrijstellingenbesluit)
Artikel 4.2.3 VCRO werd met het decreet van 18 december 2015 aangepast, waarbij werd bepaald dat de vrijstellingen niet gelden voor handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
Deze verwijzing is nuttig omdat de decretale bepalingen anders vergeten dreigen te worden als een burger enkel het besluit leest.
o Generieke uitsluiting van de vrijstellingsregeling in gebieden met waterproblematiek (art. 1.6 Vrijstellingenbesluit)
Er wordt generiek bepaald dat de vrijstellingen niet gelden in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 32quaterdecies, § 2, van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging;
3° een afgebakende oeverzone als vermeld in artikel 3, § 2, 43°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid.
Deze uitsluiting geldt natuurlijk niet als het handelingen betreft die uitgevoerd worden door of in opdracht van de beheerder van de waterloop. Dan kan de vrijstellingsregeling wel van toepassing zijn. Dat wordt in het tweede lid verduidelijkt.
o Verduidelijking van de geldende vrijstelling voor open afsluitingen bij woningen of gebouwen (art. 2.1, 6°, en art. 3.1, 6°, Vrijstellingenbesluit)
We nemen alle twijfel weg over de vraag of toegangspoorten, pijlers en dergelijke onder de bestaande vrijstelling vallen.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
Ook laten we de plaatsing van open afsluitingen toe, buiten de straal van 30 meter van de woning of het gebouw.
o Verduidelijking van de geldende vrijstelling voor niet-overdekte constructies bij woningen (art. 2.1, 8°, Vrijstellingenbesluit)
Artikel 2.1, 8° van het Vrijstellingenbesluit wordt aangepast zodat het duidelijk wordt dat:
i) de vrijstelling enkel slaat op niet overdekte constructies die geplaatst worden in de zij- of achtertuin en
ii) voor de berekening van de 80m² alleen de niet-overdekte constructies (bestaande en nieuwe constructies samen) in de zijtuin en achtertuin meegerekend moeten worden.
o Verstrenging inzake waterbeheersing (art. 2.1, en art. 3.1, Vrijstellingenbesluit)
De gewestelijke verordening hemelwater legt momenteel enkel infiltratievoorzieningen op bij vergunningsplichtige of meldingsplichtige handelingen. Daardoor kunnen belangrijke van vergunning of melding vrijgestelde oppervlakten verhard worden en rechtstreeks op de riolering aangesloten worden. Meerdere gemeenten signaleren dat hierdoor hun afkoppelingsbeleid doorkruist wordt. Door de aanpassing van de gewestelijke verordening hemelwater (verderop in het besluit) geldt de vrijstelling voor verhardingen enkel als de gewestelijke verordening wordt nageleefd (zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale). Aangezien de gewestelijke verordening van toepassing is vanaf 40 vierkante meter, betekent dit dat verhardingen groter dan 40 vierkante meter niet zonder voorafgaande infiltratievoorziening op de riolering kunnen worden aangesloten.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-cc44b9d31c668224be67d042 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
o Vrijstelling voor constructies zoals ventilatiebuizen, airconditioningsinstallaties, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen aan of op een woning of gebouw (art. 2.1, 14° en art. 3.1, 10° )
Omwille van het eenvoudige en gangbare karakter werden een aantal handelingen en/of constructies aan zijgevels, achtergevels en daken van gebouwen (zowel woningen als andere gebouwen) reeds vrijgesteld van een vergunning. Het was de bedoeling van de Vlaamse Regering in 2010 om de vrijstelling vrij algemeen te formuleren zodat ook constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen eronder zouden vallen.
Er rijst echter soms in de buitenwereld twijfel over de vraag hoe ver de bestaande vrijstelling gaat. Vandaar dat nu uitdrukkelijk aangegeven wordt dat voor het plaatsen van constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen geen stedenbouwkundige vergunning nodig is, op voorwaarde dat deze niet meer dan drie meter boven de nok van het gebouw uitsteken.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
o Vrijstelling voor afsluitingen en poorten in zeehavengebied (art. 3.1, 7° /1)
Een hoogte van 2 meter is in zeehavengebied, waar het over grote, weinig bewaakte terreinen kan gaan, vrij laag te noemen. Om voldoende veiligheid te verzekeren is een grotere afsluitingshoogte in deze gebieden aangewezen. Bovendien stoort dergelijke grotere hoogte er niet uit ruimtelijk oogpunt.
o Vrijstelling voor kleine tuinconstructies bij een gebouw (art. 3.2, 11° )
Kleine tuinconstructies bij woningen zijn vandaag de dag reeds vrijgesteld.
Echter, ook bij gebouwen, andere dan woningen, kunnen kleine tuinconstructies voorkomen. Zo zal een industrieel gebouw ook over een brievenbus beschikken.
De plaatsing van deze constructies wordt dan ook vrijgesteld.
o Vrijstelling voor selectieve verzameling en ophaling van afval (art. 2.1, 16°, 3.1, 12° en art. 10, 12° )
Voor de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval bij gebouwen is niet langer een vergunning vereist.
Voor de plaatsing ervan op privé-gebied, bij woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
Voor de plaatsing ervan op privé-gebied, bij gebouwen andere dan woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.
Hierdoor wordt het mogelijk dat glasbollen of kledingcontainers geplaatst worden op bv. de parking van een grootwarenhuis.
Voor wat betreft selectieve verzameling en ophaling van afval op openbaar domein geldt dat de oppervlakte beperkt is tot maximaal 20 vierkante meter.
o Vrijstelling voor plaatsing van elektrische laadpalen (art. 2.1, 15° en art. 3.1, 14° )
De Vlaamse overheid ondersteunt en moedigt het gebruik van elektrische wagens aan. De batterij van dergelijke wagens moet echter op geregelde tijdstippen opgeladen worden.
De plaatsing van oplaadpalen bij woningen en andere gebouwen dan woningen wordt dan ook vrijgesteld.
De plaatsing van dergelijke oplaadpalen op openbaar domein is reeds vrijgesteld aangezien deze als gewone aanhorigheden van het openbaar wegdomein kunnen beschouwd worden.
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Artikel 1.1.In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
[1 2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;]1
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4
3° /1. [5 erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid]5;
[3 3° /2. gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;]3
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en [5 bedrijvigheid]5, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° [4 ...]4;
8° open afsluiting : afsluiting in draad of draadgaas;
[5 8° /1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;]5
[3 ...]3
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° [5 voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels]5;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn [5 of voorgevellijnen]5 van het hoofdgebouw ligt;
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-415c8a8feaa7de46905f3b29 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.3.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, als de tijdelijke functiewijziging een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschrijdt. Op de eerste dag van de functiewijziging begint de periode van dertig dagen te lopen, ongeacht of de functiewijziging de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet.
Een stedenbouwkundige vergunning is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, waar op regelmatige basis aan jeugdwerk wordt gedaan, naar tijdelijke overnachtingsplaats voor jeugd, als aan al volgende voorwaarden is voldaan:
1° het jeugdwerk wordt georganiseerd door een lokaal jeugdwerkinitiatief als bedoeld in artikel 9, § 3, tweede lid, van het decreet van 20 januari 2012 houdende een vernieuwd jeugd- en kinderrechtenbeleid;
2° het lokaal jeugdwerkinitiatief is aangesloten bij een landelijk georganiseerde jeugdvereniging, erkend met toepassing van artikel 9, § 2, van het voormelde decreet;
3° het jeugdwerk wordt voornamelijk georganiseerd voor jongeren tot en met zestien jaar.]1
----------
(1)<BVR 2016-07-15/42, art. 22, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 675, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (context by lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (cited by lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6)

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

### flemish-permit-free-acts-decree-2010-07-16 p-8e12af729958e11f0e97f1e9 (context by lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6)

```text
Art. 12.2.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de plaatsing van de volgende schotelantennes :
1° een schotelantenne met een maximale diameter van 80 centimeter, geplaatst op hellende daken achter de dakrand of tegen de achtergevel van gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur;
2° een schotelantenne met een maximale diameter van 120 centimeter, geplaatst op een plat dak, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter;
3° een schotelantenne met een maximale diameter van 120 centimeter, in de achtertuin, op voorwaarde dat de hoogte beperkt blijft tot 150 centimeter.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-477e9be3f82bd2897ab5a1a6 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 7.5.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 23, 008; Inwerkingtreding : 01-04-2017>
(2)<BVR 2018-09-28/07, art. 17, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 8. - Wijzigingen van al ingerichte terreinen
```

### flemish-permit-free-acts-decree-2010-07-16 p-f52c36f1694baf6daa770830 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;
[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;
[1 9° dienstenzones langs autosnelwegen.]1
----------
(1)<BVR 2016-07-15/42, art. 24, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 677, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2024-06-07/26, art. 15, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0b1acf7eddd53505303ef8b3 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.2.De vrijstelling, vermeld in artikel 8.1, geldt alleen als de handelingen voldoen aan de volgende voorwaarden :
1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;
2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;
3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;
5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3
8° [3 ...]3
----------
(1)<BVR 2014-01-17/15, art. 8, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 25, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2018-09-28/07, art. 18, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2023-02-10/14, art. 17, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 16, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-aa137cd6d2f0c5231ed05703 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.3.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het optrekken van installaties en gebouwen van militair strategisch belang in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van leidingen van militair strategisch belang en hun aanhorigheden.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het optrekken van installaties van militair strategisch belang, door of in opdracht van de militaire overheid, gericht op de verdediging van belangrijke infrastructuur.]3
----------
(1)<BVR 2015-11-27/29, art. 679, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2018-09-28/07, art. 19, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 18, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-1b0e006bf276bf16a4b3df62 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.2, 2°, van hetzelfde besluit worden de woorden “bestaande bufferzones blijven behouden” vervangen door de woorden “bestaande buffer- en groenzones rond het terrein blijven behouden”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-permit-free-acts-decree-2010-07-16 p-a849d529521069655837167a (cited by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :
1° het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :
a) ze maken geen deel uit van een bos;
b) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;
c) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;
[3 d) ze liggen niet op openbaar domein;]3
2° het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;
3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;
[1 4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;
5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:
a) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;
b) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;
c) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;
6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;
7° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1
[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4
----------
(1)<BVR 2016-07-15/42, art. 17, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 671, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 13, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b230a92c460bcded3c909a33 (cited by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8a1a9646209826ab67b87e4e (context by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 6.2.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor volgende handelingen:
1° [7 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]7;]5
2° [5 ...]5 [6 het aanleggen [7 ...]7, openleggen, herprofileren of geheel of gedeeltelijk dempen van grachten, als de bodem van de gracht die wordt aangelegd niet dieper is dan 1,5 meter, gemeten vanaf het maaiveld. [7 ...]7;]6
3° het uitvoeren van reliëfwijzigingen van minder dan een meter [6 hoogte]6 [4 ...]4;
4° het plaatsen of herinrichten van kleinschalige toeristisch-recreatieve infrastructuur zoals zitbanken, picknicktafels, vuilbakken, fietsenrekken, speeltoestellen, infopanelen en infokiosken;
5° het plaatsen of herinrichten van kleinschalige faunavoorzieningen;
6° het aanleggen of herinrichten van infiltratie- of buffervoorzieningen met een maximale oppervlakte van 100 vierkante meter;
7° het aanleggen of herinrichten van poelen in functie van natuur- of landschapsbeheer met een maximale oppervlakte van 100 vierkante meter [6 ;]6
[6 8° het plaatsen of wijzigen van open afsluitingen.]6
De vrijstelling, vermeld in het eerste lid, geldt alleen voor handelingen ter uitvoering van:
1° een ingesteld landinrichtingsproject als vermeld in artikel 3.1.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
2° een ingesteld natuurinrichtingsproject als vermeld in artikel 47 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° een vastgestelde inrichtingsnota als vermeld in artikel 4.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
4° een project als vermeld in artikel 7.2.5 van het decreet van 28 maart 2014 betreffende de landinrichting;
5° een nuttig verklaarde ruilverkaveling met toepassing van artikel 11 van de wet van 22 juli 1970 op de ruilverkaveling van landeigendommen uit kracht van de wet;
6° een ingestelde gebruiksruil of daarop volgende ruilverkaveling met toepassing van artikel 2 van de wet van 12 juli 1976 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen uit kracht van de wet bij de uitvoering van grote infrastructuurwerken;
7° een nuttig verklaarde ruilverkaveling met toepassing van artikel 14 van de wet van 10 januari 1978 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen in der minne;
8° een goedgekeurd beheersplan op basis van artikel 43 van het Bosdecreet van 13 juni 1990;
9° een goedgekeurd beheersplan op basis van artikel 34 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
10° een goedgekeurd beheersplan zoals bedoeld in artikel 8.1.1. of artikel 8.1.3. van het Onroerenderfgoeddecreet van 12 juli 2013;]1
```

### flemish-permit-free-acts-decree-2010-07-16 p-d9a609972057f6d38647bd17 (context by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
(1)<BVR 2023-05-12/17, art. 16, 020; Inwerkingtreding : 01-01-2024>
HOOFDSTUK 10. - Openbaar domein
```

### flemish-permit-free-acts-decree-2010-07-16 p-768bbeec3c015f9fc1e3feaf (cited by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
Art. 10.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :
1° de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reliëfwijziging van minder dan 50 cm;
2° [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;
3° de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;
4° gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;
5° gebruikelijke aanhorigheden;
6° [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;
7° de ondergrondse aanhoging of uitdieping [5 of herprofilering tot een diepte of hoogte van 50 cm]5 van waterlichamen of de versteviging [6 of herprofilering]6 van oevers, [5 ...]5;
8° waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;
9° strand- en duinophogingen, strand- en duinverbredingen, het slopen van niet meer gebruikte strandhoofden;
10° de plaatsing van [6 ...]6 niet-overdekte terrassen bij horecazaken;
11° kleinschalige faunavoorzieningen langs wegen, spoorwegen en waterlopen;
[2 12° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, als de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.]2
[5 13° de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;
14° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5
[6 15° de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;
16° de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6.
----------
(1)<BVR 2010-11-26/06, art. 1, 002; Inwerkingtreding : 01-12-2010>
(2)<BVR 2016-07-15/42, art. 27, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (cited by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-5b36c2d9b6f1ccd35642071a (context by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
Art. 11.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:
1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;
2° het maximale bovengrondse volume is beperkt tot:
a) dertig kubieke meter op privaat domein. De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;
b) zestig kubieke meter op openbaar domein.]2
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>
```

