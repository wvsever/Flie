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
  "seconds": 32.8,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 }
]
```

## lk-37e9d586-bb62-4535-84c5-998610ba3c5e

- inputSha256: `6d22401e536d256605c1c223461b19dc95f6a1aeb02f4072eaefb0391192c292`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-32e33dc16e3d55ae29dc54c0 (cited), flemish-permit-free-acts-decree-2010-07-16/p-f4fca4e60d9b76ab34f1a436 (cited), flemish-permit-free-acts-decree-2010-07-16/p-7586c4a72d68980d67d91330 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-government-decree-2015/p-7ca809d0683194046d32f895 (context), flemish-permit-government-decree-2015/p-c0164bf024c85d4d3b0c00c9 (cited), flemish-permit-government-decree-2015/p-f9552c33c2fc2862b760b576 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-e5f92665e9bd4c39ee58ae73 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b41d391572d3f468a95d5425 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-fff6dbcbbd1b6f0504f76b6b (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-f5e1dfb8ffe3504d59ace167 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b64ca42d38b6b67f6895f3df (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-cc44b9d31c668224be67d042 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37e9d586-bb62-4535-84c5-998610ba3c5e","kind":"exception","title":"Permit-free acts decree of 16 July 2010, arts. 1.2 to 1.6 (Justel text updated to 26 November 2026): the exemptions apply without prejudice to other rules, in particular on protected monuments, town- and villagescapes, cultural-historical landscapes, archaeological sites and archaeology; only insofar as the acts do not conflict with the prescriptions and express permit conditions named in art. 1.3 (regional, provincial or municipal urban-development regulations and the express conditions of environmental permits for urban-development acts, as the Codex Vlaanderen text and both amending decrees read; the Justel consolidation misplaces the 2015 replacement), nor with municipal spatial implementation plans, special plans of aanleg or subdivision permits less than fifteen years old that are not on the municipal list; they never apply to acts requiring an EIA, appropriate assessment or mobility study, nor to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and their bed), servitude zones along ditches of general interest or delineated riparian zones, unless carried out by, for or with approval of the watercourse manager or concerning demolition under chapter 13","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-32e33dc16e3d55ae29dc54c0","quote":"Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f4fca4e60d9b76ab34f1a436","quote":"Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a1b569eaf483168d9cd65c91","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:\n1� een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;\n2� de erfdienstbaarheidszone langs grachten van algemeen belang"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"3� een afgebakende oeverzone"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0164bf024c85d4d3b0c00c9","versionId":"1284443","versionStart":"2017-02-23","quote":"In artikel 1.3 van hetzelfde besluit worden de woorden \"stedenbouwkundige vergunningen\" vervangen door de woorden \"omgevingsvergunningen voor stedenbouwkundige handelingen\"."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b41d391572d3f468a95d5425","versionId":"1299003","versionStart":"2016-09-29","quote":"In artikel 1.3 van hetzelfde besluit wordt tussen de woorden \"de voorschriften van\" en de woorden \"stedenbouwkundige verordeningen\" de woorden \"gewestelijke, provinciale of gemeentelijke\" ingevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b64ca42d38b6b67f6895f3df","versionId":"1298999","versionStart":"2016-09-29","quote":"(zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale)"}],"actor":{"text":"Anyone relying on an exemption of the decree (building owner, contractor) for urban-development acts in Flanders.","evidenceIds":["e1","e4"]},"action":{"text":"Can rely on an exemption only within these general limits; outside them, a permit or other authorisation may still be needed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Other rules still apply, in particular heritage permissions (protected monuments, townscapes, landscapes, archaeological sites) and archaeology rules.","evidenceIds":["e1"]},{"text":"The acts must not conflict with the prescriptions of regional, provincial or municipal urban-development regulations (stedenbouwkundige verordeningen), nor with the express conditions of environmental permits for urban-development acts. This is the wording of the Codex Vlaanderen text (version from 23 February 2017) and follows from the two amending articles: art. 2 of the decree of 15 July 2016 inserts \"gewestelijke, provinciale of gemeentelijke\" before \"stedenbouwkundige verordeningen\" (its explanatory report: not only municipal but also regional and provincial regulations must be respected), and art. 664 of the decree of 27 November 2015 replaces \"stedenbouwkundige vergunningen\" by \"omgevingsvergunningen voor stedenbouwkundige handelingen\". The Justel consolidation instead shows the 2015 replacement in place of \"stedenbouwkundige verordeningen\" and keeps \"stedenbouwkundige vergunningen\" at the end; it departs from both amending instruments.","evidenceIds":["e2","e9","e10","e11","e12"]},{"text":"The acts must not conflict with municipal spatial implementation plans, special plans of aanleg or subdivision permits less than fifteen years old not on the municipal list.","evidenceIds":["e3"]}],"exceptions":[{"text":"The decree does not apply to acts for which an EIA, an appropriate assessment or a mobility study must be drawn up.","evidenceIds":["e4"]},{"text":"The decree does not apply to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and in their bed), in servitude zones along ditches of general interest or in delineated riparian zones.","evidenceIds":["e5","e6"]},{"text":"It does apply there to acts carried out by, on behalf of or with the approval or authorisation of the watercourse or ditch manager, and to demolition under chapter 13.","evidenceIds":["e7"]}],"timing":[{"text":"The current wording of art. 1.6 dates from an amendment in force on 1 January 2025.","evidenceIds":["e8"]}],"quantities":[{"text":"Five-metre strip along classified watercourses; subdivision permits less than fifteen years old.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Arts. 1.2, 1.3 and 1.4 (p-32e33dc16e3d55ae29dc54c0, p-f4fca4e60d9b76ab34f1a436, p-7586c4a72d68980d67d91330) are outside this batch and cited as context; art. 1.2 shows one amendment with entry into force 'onbepaald'.","The VCRO provisions referred to (arts. 4.2.3, 4.4.1, § 3) and the Integrated Water Policy Decree definitions were not read.","Art. 1.3 settled on 10 December 2026: the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, p-03c47f66de1acf65fdf8a19a), art. 2 of the amending decree of 15 July 2016 (flemish-permit-free-acts-amendment-decree-2016-07-15, p-b41d391572d3f468a95d5425, with its report p-b64ca42d38b6b67f6895f3df) and art. 664 of the decree of 27 November 2015 agree; the Justel wording (p-f4fca4e60d9b76ab34f1a436) is an error of that consolidation and is not followed. Arts. 1.2 and 1.4 to 1.6 read the same in both consolidations.","This is the companion proposition on arts. 1.2 to 1.6 that the other propositions on this decree refer to.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-44311a43-16ed-4519-bd6e-ccdd6460d09f

- inputSha256: `95ee1938faac195fec8dad089c1537cd13a9dedf6600e2ad21f76b0e635abfd3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","kind":"exception","title":"Permit-free acts decree art. 2.1, 5° to 11°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no urban-development permit is needed for fences up to 2 m in side and rear garden, gates and open fences up to 2 m, closed fences up to 1 m in the front garden, non-covered constructions in side and rear garden at least 1 m from the boundary (or against an existing party wall) up to 80 m² in total including existing ones, the strictly necessary access and driveway in the front garden, small garden constructions, and detached outbuildings not for residence (including carports) at least 3 m from the boundaries in the side garden or 1 m in the rear garden, up to 40 m² in total per property and 3.5 m high; rainwater from these surfaces and buildings must not be drained off the property; items 8° and 11° are not exempt in spatially vulnerable areas other than park areas","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"5� afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;\n6� [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2\n7� gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"8� [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"9� [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"11� van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5� de handelingen, vermeld in art. 2.1, 8�, 11�, 12� en 13� zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"6� niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"10� de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2� er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3� het aantal woongelegenheden blijft ongewijzigd;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing fences, terraces, driveways, carports or garden sheds.","evidenceIds":["e1","e5"]},"action":{"text":"May carry out the listed garden works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e5","e8"]},"conditions":[{"text":"Non-covered constructions (no building volume, at most 1.5 m above ground level) in side and rear garden: at least 1 m from the plot boundary or against an existing party wall, total at most 80 m² including existing ones, rainwater not drained off the property.","evidenceIds":["e2","e7"]},{"text":"Front-garden access and driveway: only the strictly necessary, rainwater not drained off the property.","evidenceIds":["e3"]},{"text":"Detached outbuildings not for residence, including carports: at least 3 m from the boundaries in the side garden or 1 m in the rear garden, total at most 40 m² per property, at most 3.5 m high, rainwater not drained off the property; in the rear garden they may also stand on or against the plot boundary if built against an existing party wall that is not changed.","evidenceIds":["e4","e5","e9"]},{"text":"Items 8° and 11° are not exempt in spatially vulnerable areas, except park areas.","evidenceIds":["e6"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e10"]}],"exceptions":[{"text":"The driveway exemption does not cover covering or piping ditches and watercourses, except a road ditch (baangracht) under art. 12/1.3.","evidenceIds":["e3"]}],"quantities":[{"text":"Fences up to 2 m (side and rear garden, gates and open fences) and closed fences up to 1 m in the front garden; 80 m² non-covered constructions; 40 m² and 3.5 m for outbuildings; distances of 1 m and 3 m.","evidenceIds":["e1","e2","e4","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","The 30 m radius of art. 2.2, 1°, also applies to items 5°, 8° to 9° and 11° (see the companion proposition on renovation works); 'spatially vulnerable area' is defined outside this decree (VCRO) and was not read. The definition of non-covered constructions is taken from art. 1.1, 6° (p-cc97b77cfc8a04a3df02d513).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee

- inputSha256: `855a18fd471ee1571e62c18c8f24ae9451e3452883c088d0dbb08870ba334a02`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (context), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (cited), flemish-permit-free-acts-decree-2010-07-16/p-415c8a8feaa7de46905f3b29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee","kind":"exception","title":"Permit-free acts decree art. 7.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for the temporary placement of constructions other than advertising devices if, on the same property, a maximum of four periods of thirty consecutive days per calendar year is not exceeded (each period starts on the first day of placement and periods do not overlap), the placement is not in a spatially vulnerable area other than a park area, it does not jeopardise the general zoning of the area, and it involves no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"1� [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"2� de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;\n3� de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;\n4� de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.]1"}],"actor":{"text":"Anyone temporarily placing constructions (for example a tent, stand or temporary unit) on a property, including a company setting up for an event or short job.","evidenceIds":["e1"]},"action":{"text":"May place temporary constructions, except advertising devices, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1"]},"conditions":[{"text":"Not in a spatially vulnerable area (except park area); not jeopardising the general zoning of the area; no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies.","evidenceIds":["e3"]}],"timing":[{"text":"At most four periods of thirty consecutive days per calendar year on the same property; each period starts on the first day of placement even if removed earlier; periods may follow each other but do not overlap.","evidenceIds":["e2"]}],"quantities":[{"text":"Four periods of thirty days per calendar year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Temporary acts needed to carry out building works themselves fall under art. 7.1 (companion proposition), not under this article. The Council of State advice of 4 May 2010 (in this source, not normative) called the zoning condition of the draft art. 7.2, 3°, vague.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5

- inputSha256: `da1b1bd76095436418ab52c9da7107760fabf3c26b5b400219917ec2297f2db9`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-a3775510372d460760d7d5e1 (context), flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (cited), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","kind":"exception","title":"Permit-free acts decree arts. 13.1 and 13.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for demolishing installations or constructions that are themselves exempt under the decree, nor for the complete demolition of free-standing structures or constructions, unless they are small elements of value for the living environment or local identity (fountains, wayside chapels, enclosure walls, bake houses, ice cellars and the like), buildings or constructions in the inventory of architectural heritage or in areas of cultural, historical or aesthetic value on the regional plans, non-residential buildings over 1,000 m³ or mainly residential buildings over 5,000 m³ (single-family houses excepted), or demolition for infrastructure works of more than 250 m³; the complete or partial demolition of pavements not in the heritage inventory is also permit-free","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efc534bfca2b33939fbe954b","quote":"is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"1� het betreft geen kleine elementen en constructies, ge�soleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerie�n, pri�len, ijskelders;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"2� het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"3� [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residenti�le gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residenti�le gebouwen, met uitzondering van eengezinswoningen;]4\n[4 4� het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>\n(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"Demolition contractor and the owner ordering the demolition.","evidenceIds":["e2"]},"action":{"text":"May completely demolish free-standing structures, and demolish exempt installations and pavements, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Complete demolition of a free-standing structure or construction (partial demolition of buildings is not covered by this item).","evidenceIds":["e2"]}],"exceptions":[{"text":"Not for small elements of value for the living environment or local identity (fountains, kiosks, pumps, crosses, wayside chapels, enclosure walls, bake houses and similar).","evidenceIds":["e3"]},{"text":"Not for buildings or constructions in the established inventory of architectural heritage, or in areas designated on the regional plans or similar rules as of cultural, historical or aesthetic value.","evidenceIds":["e4"]},{"text":"Not for non-residential buildings over 1,000 m³ or mainly residential buildings over 5,000 m³ (single-family houses excepted), nor for demolition in infrastructure works over 250 m³.","evidenceIds":["e5"]},{"text":"Pavements in the heritage inventory are not covered by the pavement-demolition exemption.","evidenceIds":["e6"]}],"timing":[{"text":"The volume thresholds date from an amendment in force on 1 January 2023; the regional-plan heritage-area exclusion from 24 August 2024.","evidenceIds":["e7"]}],"quantities":[{"text":"1,000 m³ for non-residential buildings; 5,000 m³ for mainly residential buildings other than single-family houses; 250 m³ for demolition in infrastructure works.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 13.1 (p-efc534bfca2b33939fbe954b) is outside this batch's assigned passages and is cited as context. A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. Whether a building is 'free-standing' (vrijstaand) was not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6

- inputSha256: `8fca7f2b2d498f5f1417daeba9d2f944dafed8d8f773573c86367eeabc07e16d`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (context), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (cited), flemish-permit-free-acts-decree-2010-07-16/p-8e12af729958e11f0e97f1e9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9eb4fc78-583d-4c17-87bb-2ff364c97ac6","kind":"exception","title":"Permit-free acts decree art. 12.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for telecommunication transmitting and receiving installations placed entirely inside existing buildings or constructions, on the outside of existing buildings in the façade colour or a neutral colour without rising above them, on an existing building in an industrial area with a supporting structure of at most 5 m above the building, on a permitted pylon or mast without increasing its height, on an existing permitted high-voltage pylon raising it by at most 5 m, on existing lighting poles on public domain up to 5 m above the luminaire, for stability and safety of existing installations, and ground-based installations up to 5 m high with above-ground volumes per operator of 3 to 30 m³ depending on antenna height, or up to 30 m³ on public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"1� de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"2� [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1\n3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"4� de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;\n5� de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"6� de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;\n7� de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1\n[3 9� de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-605c949c5f9e5c928b77d09d","quote":"de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :"}],"actor":{"text":"Telecom operators and the installers placing transmitting and receiving installations.","evidenceIds":["e1","e2"]},"action":{"text":"May place telecom transmitting and receiving installations in the listed situations without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"Outside existing buildings: in the façade colour or a neutral colour, not above the building; on industrial-area buildings: supporting structure at most 5 m above the building; on permitted masts: no height increase; on high-voltage pylons: at most 5 m higher.","evidenceIds":["e2","e3"]},{"text":"Lighting poles on public domain: at most 5 m above the luminaire or existing infrastructure.","evidenceIds":["e4"]}],"quantities":[{"text":"Ground-based installations at most 5 m high with an above-ground volume per public operator from 3 m³ (highest antenna below 15 m) to 30 m³ (above 35 m); public domain at most 30 m³ and 5 m.","evidenceIds":["e7","e5","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Item 8°, b) and c) (5 and 10 m³ for antennas below 25 and 35 m) were read but are summarised only. Radiation standards for transmitting antennas (VLAREM II part 6) and any environmental permit for the installation's operation were not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c2687d0a-492a-4e32-97b2-782ba483e9da

- inputSha256: `4bbba9cfc52eb0a0938df3f7776b1c407ba60f667e8ed545866bb598fc8b6615`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-477e9be3f82bd2897ab5a1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-f52c36f1694baf6daa770830 (cited), flemish-permit-free-acts-decree-2010-07-16/p-0b1acf7eddd53505303ef8b3 (cited), flemish-permit-free-acts-decree-2010-07-16/p-aa137cd6d2f0c5231ed05703 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2687d0a-492a-4e32-97b2-782ba483e9da","kind":"exception","title":"Permit-free acts decree arts. 8.1 and 8.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for re-arranging, in line with their function, listed sites such as public cemeteries, parks, recreation and sports grounds, railway domain (without more tracks), carpool and park-and-ride sites, water-treatment sites and sites with installations for producing, transporting and distributing drinking water, electricity or natural gas, if no covered constructions over 100 m² or buildings over 40 m² are erected; only if the existing sites, buildings and pavements are mainly permitted, the site is not extended and existing buffer and green zones are kept, there is no permit-bound change of function, no demolition of buildings except under chapter 13, no spatially vulnerable area other than parks, no deforestation, significant relief change or change of water bodies, and rainwater is kept on the site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"6� terreinen voor waterzuivering, met inbegrip van de installaties;\n7� terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"1� de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;\n2� het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;\n3� er wordt geen vergunningsplichtige functiewijziging uitgevoerd;\n4� [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;\n5� de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;\n6� de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.\n7� [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"1� openbare begraafplaatsen,\n2� openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;\n3� al dan niet openbare terreinen voor recreatie;\n4� [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;\n[3 4� /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3\n5� sportterreinen;"}],"actor":{"text":"Manager or owner of the listed sites (for example a utility, water-treatment or sports site) and the contractor re-arranging it.","evidenceIds":["e1","e2"]},"action":{"text":"May re-arrange the site in line with its function without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e5"]},"conditions":[{"text":"No covered constructions over 100 m² and no buildings over 40 m²; the re-arrangement is proper to the site's function.","evidenceIds":["e1"]},{"text":"Existing sites, buildings, constructions and pavements mainly permitted or deemed permitted; site not extended; existing buffer and green zones kept; no permit-bound change of function; no demolition of buildings except under chapter 13; not in a spatially vulnerable area other than parks; no deforestation, significant relief change or change of water bodies; rainwater not drained off the site.","evidenceIds":["e3"]}],"timing":[{"text":"The buffer-zone wording of art. 8.2, 2°, dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]}],"quantities":[{"text":"Covered constructions up to 100 m², buildings up to 40 m².","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 8.1 (p-f52c36f1694baf6daa770830) is outside this batch's assigned passages and is cited as context for its conditions in art. 8.2. Items 1° to 7° are quoted; airports and motorway service areas (8° and 9°) were read and are not detailed.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2

- inputSha256: `d36e25adda6cdeeb72df38cb81c51ad2c2d0bfae225fd68c7d137fac32f6accf`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2","kind":"exception","title":"Permit-free acts decree art. 2.1, 1° to 4°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no urban-development permit is needed for customary underground constructions (unless contrary to an approved building-line or expropriation plan), works on façades and roofs that do not worsen the energy performance or change the physical building volume, external insulation of façades and roofs up to 26 cm with its usual finish without crossing the building line, solar panels or solar water heaters on a flat roof (up to 1 m above the roof edge), integrated in or on a pitched roof, on a façade (up to 4 m² per façade) or on a balcony railing, and interior renovations; where façade, roof or interior works involve stability works the exemption applies only if an architect is appointed for design and supervision; the works must be within 30 m of the dwelling, without a permit-bound change of function or of the number of dwelling units, and façade works, insulation and façade or balcony solar panels are excluded in World Heritage areas and their buffer zones and on inventoried but unprotected buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"1� [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2� [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2/1� [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"3� [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:\na) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;\nb) ze zijn ge�ntegreerd in of op het hellende dakvlak;\nc) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;\nd) ze zijn bevestigd aan een balkonafsluiting]7;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"4� [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>\n(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residenti�le woning of bedrijfswoning;]3\n2� er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3� het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"6� de handelingen, vermeld in artikel 2.1, 2�, 2/1�, 3�, c) en d), van dit besluit, worden niet uitgevoerd:\na) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5."},{"id":"e11","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e13","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;"},{"id":"e14","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the contractor carrying out renovation, insulation or solar works there.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Façade and roof works must not worsen the building's energy performance or change its physical volume.","evidenceIds":["e3"]},{"text":"If façade, roof or interior works involve stability works, an architect must be appointed for design and supervision for the exemption to apply.","evidenceIds":["e3","e6"]},{"text":"External insulation may not cross the building line (rooilijn).","evidenceIds":["e4"]},{"text":"Solar panels or solar water heaters: on a flat roof up to 1 m above the roof edge, integrated in or on a pitched roof, on a façade up to 4 m² per façade, or on a balcony railing.","evidenceIds":["e5"]},{"text":"The works are carried out entirely within 30 m of the mainly permitted or deemed-permitted dwelling, without a permit-bound change of function and without changing the number of dwelling units.","evidenceIds":["e8"]}],"exceptions":[{"text":"Underground constructions contrary to an approved building-line plan, its setback zone or an approved expropriation plan are not exempt.","evidenceIds":["e2"]},{"text":"Façade and roof works, external insulation and façade or balcony solar panels are not exempt in World Heritage areas or their buffer zones, or on buildings in the established inventory of architectural heritage that are not protected.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The current wording of 2°, 2/1°, 3° and 4° dates from amendments in force on 1 March 2026: art. 2 of the decree of 6 February 2026 replaced points 2° and 4° by wording without an architect condition. The architect condition for stability works was added to points 2° and 4° by art. 14 of the decree of 10 July 2026, in the version dated from 5 September 2026; art. 19 of that decree gives earlier effect only to arts. 1, 11, 12, 13 and 16, 2°, not to art. 14. From 1 March to 4 September 2026 points 2° and 4° therefore carried no architect condition (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3).","evidenceIds":["e7","e11","e12","e13","e14"]}],"quantities":[{"text":"External insulation at most 26 cm; flat-roof solar at most 1 m above the roof edge; façade solar at most 4 m² per façade; radius of 30 m from the dwelling.","evidenceIds":["e4","e5","e8"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Footnotes (7) and (8) are in the passage after the article's list (p-198352833445d4dccfdc8429); the link between footnote numbers and items follows the bracket markers in the Justel text. The decree of 10 July 2026 states no entry-into-force date for art. 14; 5 September 2026 is the date this Justel footnote and Codex Vlaanderen give (Gazette of 26 August 2026), not a quoted rule.","Whether the building is 'mainly permitted' (hoofdzakelijk vergund) or deemed permitted is a separate legal question not researched. EPB obligations and the architect-exemption decree were not checked; the architect condition here concerns only this exemption.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf

- inputSha256: `778785e65b7c20263c32b9a3f4233b65c2f67ef0bc4d5f8ebf5ef8220cbde17b`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","kind":"exception","title":"Permit-free acts decree art. 6.1 (Justel text updated to 26 November 2026): no urban-development permit is needed to fell tall trees (trunk circumference of one metre at one metre above ground) that are not part of a forest, lie in a residential, agricultural or industrial area in the broad sense (not a residential-park area), within 15 m of the permitted dwelling or permitted farm or business buildings and not on public domain; nor for single trees or a few trees in a row felled because of acute danger to buildings or third parties of falling over, after prior written consent of the mayor; other items cover trees in approved management plans, agroforestry, safety strips of pipelines and high-voltage lines (at the operator's request), railway safety and trees on public domain replanted in the next planting season","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"1� het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :\na) ze maken geen deel uit van een bos;\nb) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;\nc) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;\n[3 d) ze liggen niet op openbaar domein;]3"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"2� het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"5� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:\na) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;\nb) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;\nc) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"7� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van ��n meter boven het maaiveld een stamomtrek van ��n meter heeft.]4"}],"actor":{"text":"Owner of the land and the contractor or landscaper felling trees (for pipeline and high-voltage strips: the network operator or someone at its request).","evidenceIds":["e1","e3"]},"action":{"text":"May fell the listed tall trees without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"General case: not part of a forest; in a residential, agricultural or industrial area in the broad sense and not in a residential-park area; within 15 m of the permitted dwelling or farm or business buildings; not on public domain.","evidenceIds":["e1"]},{"text":"Acute danger: single trees or a few trees in a row at acute risk of falling on buildings or third parties, only after prior written consent of the mayor.","evidenceIds":["e2"]},{"text":"Pipelines and high-voltage lines: by or at the request of the operator, in the protected zone of underground gas or liquid pipelines, 25 m either side of overhead and 5 m either side of underground high-voltage lines.","evidenceIds":["e3"]},{"text":"Public domain: only with replanting in the immediate surroundings in the next planting season.","evidenceIds":["e4"]}],"quantities":[{"text":"Tall tree: trunk circumference of one metre at one metre above ground level; 15 m radius; safety strips of 25 m and 5 m.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions) and municipal tree regulations were not researched and may still apply. Items 3°, 4° and 6° (management plans, agroforestry, railway) were read but not detailed; footnotes (4) and (5) of this article are not shown in the archived passage.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93

- inputSha256: `059fe3b240fffc53e4a0e62e9592137f10d7035dc43b3fc8de680db647317d24`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","kind":"exception","title":"Permit-free acts decree art. 10 (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no urban-development permit is needed for pavements whose total additional area of spatially related acts is 300 m² or less with a relief change of less than 50 cm, changing an existing pavement (not replacing a permeable by an impermeable one), raised crossings and speed bumps within the existing paved width, customary underground constructions and connections such as drinking-water, rainwater, waste-water, electricity, natural-gas, heating and cooling network lines and other utilities, customary appurtenances, covered cycle sheds up to 100 m² and 5 m with on-site infiltration, urgent water-management works, electric charging infrastructure (not buildings), weirs with the watercourse manager's approval, solar panels on motorway or railway verges by or with the road manager outside spatially vulnerable areas, and like-for-like replacement of bridges and tunnels for safety or load capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"1� de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reli�fwijziging van minder dan 50 cm;\n2� [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;\n3� de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;\n4� gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;\n5� gebruikelijke aanhorigheden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"6� [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"8� waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[5 13� de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;\n14� de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[6 15� de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;\n16� de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6."}],"actor":{"text":"Road, utility and civil-engineering contractors and the public managers on whose behalf they work on public domain.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works on public domain without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Pavements: total additional area of the spatially related acts 300 m² or less and relief change below 50 cm.","evidenceIds":["e2"]},{"text":"Covered cycle sheds: rainwater infiltrates on site.","evidenceIds":["e3"]},{"text":"Weirs and similar measures: on behalf of or with approval or authorisation of the watercourse manager; solar panels on verges: by, for or with consent of the road manager, within 30 m of the road or rail edge.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Changing an existing pavement is not exempt where a permeable pavement is replaced by an impermeable one.","evidenceIds":["e2"]},{"text":"Charging infrastructure excludes buildings; solar panels on verges are not exempt in spatially vulnerable areas.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"300 m² of additional pavement and less than 50 cm relief change; cycle sheds at most 100 m² and 5 m high; solar panels within 30 m of the road surface or rail.","evidenceIds":["e2","e3","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Items 7°, 9° to 12° (water bodies and banks, beach and dune works, terraces, fauna provisions, waste containers) were read but not detailed. The footnotes (3) to (6) are in the following passage (p-d8980cd901f08830c10c119d, outside this batch); according to the amendment list, art. 10 was last amended by the Flemish Government decree of 6 February 2026.","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ee178905-8769-4ce3-8812-a3e4156cf2e5

- inputSha256: `8ef035ea585d8bf87ad9790ad2e1330ae55fd2957308df3c51746879e5851fee`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b591c00fb6064d6904de20ae (context), flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (cited), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-97c99f2d51ddf382ce7f4ba4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-18dc736d0ae7d5a619e93129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b541768d2287376dc4b720b1 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-0f2de4a9febfdadfb096ade4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee178905-8769-4ce3-8812-a3e4156cf2e5","kind":"exception","title":"Permit-free acts decree art. 7.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for temporary acts needed to carry out permitted, acknowledged-notified, permit-free or non-permit-bound acts if they take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement, and they must be undone within thirty days after the end of the works; nor for temporarily placing movable constructions during permitted, notified, exempt or non-permit-bound renovation or rebuilding of buildings to house functions that cannot continue in the building, for at most two years (permitted or notified works) or one year (exempt or non-permit-bound works), at most 3.5 m high, at least 2 m from side and rear boundaries on private land, and removed within thirty days after the renovated building is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 ."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;\n2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;\n3� de maximale hoogte is beperkt tot 3,5 meter;\n4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;\n5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>\n(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-18dc736d0ae7d5a619e93129","versionId":"1539380","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren"},{"id":"e6","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-f3dd292e2fedd6f569638292","versionId":"1539341","versionStart":"2026-03-01","quote":"1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;"}],"actor":{"text":"Contractor and building owner carrying out permitted, acknowledged-notified or permit-free works.","evidenceIds":["e1"]},"action":{"text":"May carry out temporary site acts (site set-up) and place temporary movable constructions for displaced functions without a separate urban-development permit, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Temporary acts must be needed to carry out the permitted, acknowledged-notified, permit-free or non-permit-bound acts and take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement. The words \"or non-permit-bound\" in the first paragraph were inserted from 1 March 2026 by art. 15, 1° of the decree of 6 February 2026 and stand in the Codex Vlaanderen text; the Justel consolidation omits them.","evidenceIds":["e1","e5","e6"]},{"text":"Movable constructions house functions that cannot continue in the building during the works; at most 3.5 m high; on private land at least 2 m from side and rear boundaries.","evidenceIds":["e3"]}],"timing":[{"text":"Temporary acts are undone within thirty days after the end of the works.","evidenceIds":["e1"]},{"text":"Movable constructions: at most two years for permitted or notified renovation or rebuilding, at most one year for exempt or non-permit-bound renovation, removed within thirty days after the building is taken into use.","evidenceIds":["e3"]},{"text":"The works-and-site-strip wording and the 30-day rule date from an amendment in force on 24 August 2024; the references to non-permit-bound acts (first paragraph) and renovations (second paragraph) from 1 March 2026.","evidenceIds":["e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, art. 7.1 in its version from 1 March 2026, p-18dc736d0ae7d5a619e93129) and art. 15 of the amending decree of 6 February 2026 (p-f3dd292e2fedd6f569638292): the Justel consolidation applied art. 15, 2° and 3° but not 1°; the text of the instrument is followed.","Art. 7.1 (p-ed5e1ae7866cf652e1b9ccb1) is outside this batch's assigned passages and is cited as context because it governs construction-site set-up next to art. 7.2. Use of public domain (road occupation, GIPOD, municipal permits for containers and scaffolding) is governed by other rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: a site may record the end-of-works date and a company-set reminder to clear temporary site facilities within thirty days; this is the company's own planning aid, not a compliance statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-44311a43-16ed-4519-bd6e-ccdd6460d09f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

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

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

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

### flemish-permit-free-acts-decree-2010-07-16 p-a3775510372d460760d7d5e1 (context by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 12/1.6. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van volgende infrastructuur ter inrichting van een vrije zwemzone als vermeld in hoofdstuk 5.32, subafdeling 5.32.8.5 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne:
1° voorzieningen die voortvloeien uit de verplichtingen of maatregelen opgelegd bij titel II van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, of uit een risicobeoordeling als vereist door die regelgeving;
2° installaties voor het afbakenen, beveiligen en toegankelijk maken van de zwemzone, zoals steigers, infoborden, toegangsvoorzieningen, drijvende constructies, boeien en signalisatie;
3° basisvoorzieningen inzake hygiëne en afvalbeheer.
De vrijstelling, vermeld in het eerste lid, geldt wanneer aan al de volgende voorwaarden is voldaan:
1° het gaat om een vrije zwemzone die toegankelijk is of openbaar voor iedereen om te zwemmen, al dan niet binnen bepaalde openingstijden en al dan niet tegen betaling van een toegangsprijs;
2° de vrije zwemzone beschikt over een goedgekeurde risicoanalyse van het Departement Zorg en een akte name voor een melding van een vrije zwemzone;
3° het betreft geen gebouwen.]1
----------
(1)<Ingevoegd bij BVR 2026-10-16/09, art. 34, 025; Inwerkingtreding : 06-12-2026>
HOOFDSTUK 13. - Afbraak
```

### flemish-permit-free-acts-decree-2010-07-16 p-efc534bfca2b33939fbe954b (cited by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0887e8391b47c67ebce7d3c6 (cited by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.2.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;
3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4
[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4
----------
(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 64, 007; Inwerkingtreding : 01-01-2016>
(3)<BVR 2015-11-27/29, art. 684, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b71a12493a95ced571d2f1a6 (context by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak of volledige bovengrondse afbraak van een bestaande pyloon of mast en aanhorigheden zoals leidingen en omvormingsstations.]1
----------
(1)<Ingevoegd bij BVR 2018-09-28/07, art. 28, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 13/1.
<Opgeheven bij BVR 2021-04-02/34, art. 2, 017; Inwerkingtreding : 01-05-2022>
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

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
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

### flemish-permit-free-acts-decree-2010-07-16 p-b230a92c460bcded3c909a33 (context by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>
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

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (context by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-b591c00fb6064d6904de20ae (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 6.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel [3 of poel voor amfibieën]3 met een maximale oppervlakte van 100 vierkante meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 19, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 15, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 14, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 7. - Tijdelijke handelingen
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-97c99f2d51ddf382ce7f4ba4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel of poel voor amfibieën met een maximale oppervlakte van 100 vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-18dc736d0ae7d5a619e93129 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de werk- en werfstrook die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning of niet vergunningsplichtig zijn;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b541768d2287376dc4b720b1 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de herinrichting van de volgende al dan niet omheinde terreinen, als er geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;
4°/1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen met ondergrondse of bovengrondse installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt.
9° dienstenzones langs autosnelwegen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-0f2de4a9febfdadfb096ade4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 6.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, worden tussen het woord “veedrinkpoel” en de woorden “met een” de woorden “of poel voor amfibieën” ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

