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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-2e8a6068-877a-4b31-9d1f-92be269b39e1

- inputSha256: `08980f0f6bf06b7f7a59a4c31174e291b2d48a6c7bb4cd828bfe4304b2dd39bc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8d9f5c361efa5e4b5b131b6d (context), flemish-permit-free-acts-decree-2010-07-16/p-f9d51ed3810aca06b209473a (cited), flemish-permit-free-acts-decree-2010-07-16/p-e586142a503bf3c9bab36661 (cited), flemish-permit-free-acts-decree-2010-07-16/p-999d1597d3f5001aec0d828a (context), flemish-permit-free-acts-decree-2010-07-16/p-8480e827bb4a07e1d8e9a372 (cited), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","kind":"exception","title":"Permit-free acts decree arts. 4.1 to 4.4 (Justel text updated to 26 November 2026): in industrial areas in the broad sense, outside port areas, no urban-development permit is needed for constructions (not buildings or pavements) serving the existing industry, within 30 m of a mainly permitted building, at most 10 m high and 200 m² per project zone, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries; for pavements serving the existing industry where a special plan of aanleg or spatial implementation plan exists, within 30 m of a permitted building, a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone, at least 10 m from residential areas and from spatially vulnerable areas other than park areas and 3 m from boundaries; and for single-storey buildings of the function industry where such a plan exists, within 30 m of a permitted building, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from boundaries, at most 10 m high and 100 m² per project zone (and a ground area of at most 100 % of the already permitted ground area of the buildings), with a fire load below 350 MJ/m², fire compartmentation kept or 5 m from other buildings, and emergency access not reduced; all only if not in front of the building line, not in ecological network zones, without deforestation, not contrary to planning rules and with rainwater kept on the property","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"1� het betreft geen gebouwen of verhardingen;\n2� de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) tien meter in overige gebieden;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;\n6� de constructies liggen op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"2� voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"4� [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;\n5� de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"1� het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"4� in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) ��n bouwlaag en tien meter in overige gebieden;\n8� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;\n9� de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"1� ze zijn gelegen in een industriegebied in de ruime zin;\n2� ze liggen niet voor de rooilijn;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"4� ze gaan niet gepaard met een ontbossing;\n5� ze zijn niet strijdig met stedenbouwkundige voorschriften.]1\n[2 \"6� het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"1� de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"2� voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"5� [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"6� het gebouw ligt op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"3� ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"}],"actor":{"text":"Company operating in an industrial area in the broad sense (for example a contractor's own yard or workshop) and the builder it hires.","evidenceIds":["e1","e9","e13"]},"action":{"text":"May place constructions, lay pavements or erect small industrial buildings without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e6","e9"]},"conditions":[{"text":"Constructions: not buildings or pavements, serving the existing industry, within 30 m of the mainly permitted or deemed-permitted building, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, emergency access not reduced.","evidenceIds":["e1","e2","e4","e21"]},{"text":"Pavements: serving the existing industry, a special plan of aanleg or spatial implementation plan exists for the place, within 30 m of a mainly permitted or deemed-permitted building, at least 10 m from residential and spatially vulnerable areas (other than park areas) and 3 m from all plot boundaries.","evidenceIds":["e5","e7","e14","e15"]},{"text":"Buildings: function industry and business related to the existing activity, not an operator's dwelling; a special plan of aanleg or spatial implementation plan exists for the place; within 30 m of a mainly permitted or deemed-permitted building; at least 30 m from residential and spatially vulnerable areas (other than park areas) and 5 m from all plot boundaries; ground area (grondoppervlakte) at most 100 % of the already permitted ground area of the buildings; fire compartmentation rules stay applicable when attached, otherwise at least 5 m from other buildings; emergency access not reduced.","evidenceIds":["e8","e9","e11","e16","e17","e18","e19"]},{"text":"All: in an industrial area in the broad sense, not in front of the building line, not in a zone of the ecological infrastructure network designated in a management plan or species protection programme, without deforestation, not contrary to planning rules, rainwater not drained off the property (art. 4.4).","evidenceIds":["e12","e13","e20"]}],"quantities":[{"text":"Outside port areas: constructions at most 10 m high and 200 m² per project zone; pavements a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone; buildings one storey and at most 10 m, at most 100 m² per project zone, fire load below 350 MJ/m².","evidenceIds":["e3","e4","e6","e7","e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Port-area values (delineated sea-port areas: 50 m radius, 20 m height, 300 or 500 m²) were read but are not detailed. 'Project zone' is defined in art. 1.1 (p-5e852954790032a399c3d2f7, outside this batch, read as context).","Whether a contractor's yard activities are classified installations needing an environmental permit for operation is a separate question not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-ca91c0268c28903f02d8033c) found this record a duplicate of the ACTIVE atomic records lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3), which state the same exemptions with art. 4.4 and also the delimited seaport values; use those records. It was not marked MERGED because the surviving records lie outside this improvement package and would need MERGED_FROM back-edges; the merge is left to a session that may edit them. Corrected here against the archived text: the 100 % limits of arts. 4.2, 4°, and 4.3, 5°, concern ground area (grondoppervlakte), not floor area, and the 30 m and 10 m setbacks of arts. 4.1, 6°, a), and 4.2, 5°, a), apply to residential areas and to spatially vulnerable areas other than park areas.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37e9d586-bb62-4535-84c5-998610ba3c5e

- inputSha256: `c72b3d06f1481d5cdfc8d98b2dd4bde89ee9ec52f180538c9cc165517c69500c`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-32e33dc16e3d55ae29dc54c0 (cited), flemish-permit-free-acts-decree-2010-07-16/p-f4fca4e60d9b76ab34f1a436 (cited), flemish-permit-free-acts-decree-2010-07-16/p-7586c4a72d68980d67d91330 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-government-decree-2015/p-7ca809d0683194046d32f895 (context), flemish-permit-government-decree-2015/p-c0164bf024c85d4d3b0c00c9 (cited), flemish-permit-government-decree-2015/p-f9552c33c2fc2862b760b576 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-e5f92665e9bd4c39ee58ae73 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b41d391572d3f468a95d5425 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-fff6dbcbbd1b6f0504f76b6b (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-f5e1dfb8ffe3504d59ace167 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b64ca42d38b6b67f6895f3df (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-cc44b9d31c668224be67d042 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37e9d586-bb62-4535-84c5-998610ba3c5e","kind":"exception","title":"Permit-free acts decree of 16 July 2010, arts. 1.2 to 1.6 (Justel text updated to 26 November 2026): the exemptions apply without prejudice to other rules, in particular on protected monuments, town- and villagescapes, cultural-historical landscapes, archaeological sites and archaeology; only insofar as the acts do not conflict with the prescriptions and express permit conditions named in art. 1.3 (regional, provincial or municipal urban-development regulations and the express conditions of environmental permits for urban-development acts, as the Codex Vlaanderen text and both amending decrees read; the Justel consolidation misplaces the 2015 replacement), nor with municipal spatial implementation plans, special plans of aanleg or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code; they never apply to acts requiring an EIA, appropriate assessment or mobility study, nor to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and their bed), servitude zones along ditches of general interest or delineated riparian zones, unless carried out by, on behalf of or with the approval or authorisation of the manager of the watercourse or ditch or concerning demolition under chapter 13","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-32e33dc16e3d55ae29dc54c0","quote":"Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f4fca4e60d9b76ab34f1a436","quote":"Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a1b569eaf483168d9cd65c91","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:\n1� een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;\n2� de erfdienstbaarheidszone langs grachten van algemeen belang"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"3� een afgebakende oeverzone"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0164bf024c85d4d3b0c00c9","versionId":"1284443","versionStart":"2017-02-23","quote":"In artikel 1.3 van hetzelfde besluit worden de woorden \"stedenbouwkundige vergunningen\" vervangen door de woorden \"omgevingsvergunningen voor stedenbouwkundige handelingen\"."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b41d391572d3f468a95d5425","versionId":"1299003","versionStart":"2016-09-29","quote":"In artikel 1.3 van hetzelfde besluit wordt tussen de woorden \"de voorschriften van\" en de woorden \"stedenbouwkundige verordeningen\" de woorden \"gewestelijke, provinciale of gemeentelijke\" ingevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b64ca42d38b6b67f6895f3df","versionId":"1298999","versionStart":"2016-09-29","quote":"(zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale)"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening."}],"actor":{"text":"Anyone relying on an exemption of the decree (building owner, contractor) for urban-development acts in Flanders.","evidenceIds":["e1","e4"]},"action":{"text":"Can rely on an exemption only within these general limits; outside them, a permit or other authorisation may still be needed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Other rules still apply, in particular heritage permissions (protected monuments, townscapes, landscapes, archaeological sites) and archaeology rules.","evidenceIds":["e1"]},{"text":"The acts must not conflict with the prescriptions of regional, provincial or municipal urban-development regulations (stedenbouwkundige verordeningen), nor with the express conditions of environmental permits for urban-development acts. This is the wording of the Codex Vlaanderen text (version from 23 February 2017) and follows from the two amending articles: art. 2 of the decree of 15 July 2016 inserts \"gewestelijke, provinciale of gemeentelijke\" before \"stedenbouwkundige verordeningen\" (its explanatory report: not only municipal but also regional and provincial regulations must be respected), and art. 664 of the decree of 27 November 2015 replaces \"stedenbouwkundige vergunningen\" by \"omgevingsvergunningen voor stedenbouwkundige handelingen\". The Justel consolidation instead shows the 2015 replacement in place of \"stedenbouwkundige verordeningen\" and keeps \"stedenbouwkundige vergunningen\" at the end; it departs from both amending instruments.","evidenceIds":["e2","e9","e10","e11","e12"]},{"text":"The acts must not conflict with municipal spatial implementation plans, special plans of aanleg, or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land (omgevingsvergunningen voor het verkavelen van gronden) less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code.","evidenceIds":["e3","e13"]}],"exceptions":[{"text":"The decree does not apply to acts for which an EIA, an appropriate assessment or a mobility study must be drawn up.","evidenceIds":["e4"]},{"text":"The decree does not apply to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and in their bed), in servitude zones along ditches of general interest or in delineated riparian zones.","evidenceIds":["e5","e6"]},{"text":"It does apply there to acts carried out by, on behalf of or with the approval or authorisation of the watercourse or ditch manager, and to demolition under chapter 13.","evidenceIds":["e7"]}],"timing":[{"text":"The current wording of art. 1.6 dates from an amendment in force on 1 January 2025.","evidenceIds":["e8"]}],"quantities":[{"text":"Five-metre strip along classified watercourses; subdivision permits less than fifteen years old.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Arts. 1.2, 1.3 and 1.4 (p-32e33dc16e3d55ae29dc54c0, p-f4fca4e60d9b76ab34f1a436, p-7586c4a72d68980d67d91330) are outside this batch and cited as context; art. 1.2 shows one amendment with entry into force 'onbepaald'.","The VCRO provisions referred to (arts. 4.2.3, 4.4.1, § 3) and the Integrated Water Policy Decree definitions were not read.","Art. 1.3 settled on 10 December 2026: the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, p-03c47f66de1acf65fdf8a19a), art. 2 of the amending decree of 15 July 2016 (flemish-permit-free-acts-amendment-decree-2016-07-15, p-b41d391572d3f468a95d5425, with its report p-b64ca42d38b6b67f6895f3df) and art. 664 of the decree of 27 November 2015 agree; the Justel wording (p-f4fca4e60d9b76ab34f1a436) is an error of that consolidation and is not followed. Arts. 1.2 and 1.4 to 1.6 read the same in both consolidations.","This is the companion proposition on arts. 1.2 to 1.6 that the other propositions on this decree refer to.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), the art. 1.4 condition now names both kinds of subdivision permit and the municipal list of art. 4.4.1, § 3, VCRO (e13), and the title names the manager of the watercourse or ditch, as art. 1.6, second paragraph, reads. The art. 1.3 conclusion is unchanged. The general limits stay in this one companion record, which the other records of this decree cite."]}
```

## lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3

- inputSha256: `742bda1e485521e649afee296eff90d20655e89c480051bf5a3fd8540f340d58`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-5bdd3ceba6c2aa7471c5fa5c (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-96fa612104af220317177dd4 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-9385cba007452095d9522776 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0642fcdaf89b6abda839df3c (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-e07906a3f54ffa68effa23da (context), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context), flemish-notification-acts-amendment-decree-2026-02-06/p-9577bc8fee6fbbd1487ca55a (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-2a0260a992b8ec440126864a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-2cace99cd11983f6afba920a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-4855c3f73881fb555dd4389d (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e692e8f95ca8cde8928c88f7 (context), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context), architect-profession-act-1939-02-20/p-be6b9043b17948e01a76cc64 (cited), architect-profession-act-1939-02-20/p-87223fdbb060612463d5769a (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3","kind":"amendment","title":"Permit-free acts decree arts. 2.1 and 3.1, points 2° and 4°: from 1 March to 4 September 2026 the exemption for façade and roof works and for interior renovations at mainly permitted or deemed-permitted buildings carried no architect condition, also where stability works were involved (wording of arts. 2 and 4 of the decree of 6 February 2026); arts. 14 and 15 of the Flemish government decree of 10 July 2026 added that, where stability works are involved, the exemption applies only if an architect is appointed for design and supervision, in the version dated from 5 September 2026 and without earlier effect; according to a Codex Vlaanderen publisher note (not binding text), actions for annulment of arts. 14 and 15 are pending before the Council of State","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;"},{"id":"e2","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"},{"id":"e3","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;"},{"id":"e4","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"},{"id":"e5","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e6","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-d54638ea71939790ebb0e894","versionId":"1549451","versionStart":"2026-09-05","quote":"Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd."},{"id":"e7","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0642fcdaf89b6abda839df3c","versionId":"1549449","versionStart":"2026-09-05","quote":"4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-9577bc8fee6fbbd1487ca55a","versionId":"1539805","quote":"Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen."},{"id":"e10","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-4855c3f73881fb555dd4389d","versionId":"1539356","quote":"De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld."},{"id":"e11","sourceId":"architect-profession-act-1939-02-20","passageId":"p-be6b9043b17948e01a76cc64","quote":"voor welke door de wetten, besluiten en reglementen een voorafgaande aanvraag om toelating tot bouwen is opgelegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."},{"id":"e13","sourceId":"architect-profession-act-1939-02-20","passageId":"p-be6b9043b17948e01a76cc64","quote":"Wat betreft de openbare instellingen en de particulieren, mogen er afwijkingen toegestaan worden door den Gouverneur, op voorstel van het Schepencollege der gemeente, waar de werken moeten uitgevoerd worden.\nBij een koninklijk besluit worden de werken aangeduid waarvoor de medewerking van een architect niet verplichtend zal zijn."}],"actor":{"text":"The client (bouwheer) and the contractor carrying out façade and roof works or interior renovations involving stability works at a mainly permitted or deemed-permitted building in Flanders, dwelling (art. 2.1) or other building (art. 3.1).","evidenceIds":["e5","e6"]},"action":{"text":"From 5 September 2026 may rely on the exemption of points 2° and 4° for works involving stability works only if an architect is appointed for the design and supervision of the works; for works from 1 March to 4 September 2026 the wording of points 2° and 4° set no such condition.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Wording from 1 March 2026 (decree of 6 February 2026, in force that day): point 2° of arts. 2.1 and 3.1 reads 'handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek(e) bouwvolume te wijzigen' and point 4° reads 'binnenverbouwingen', with no words on stability works or an architect.","evidenceIds":["e1","e2","e3","e4","e12"]},{"text":"Per the reports to the government on the two decrees of 6 February 2026, the interior works with stability works that were notifiable under old art. 2 of the notification decree were exempted because of their small impact and size, and moved to the permit-free acts decree. The reports are explanation, not operative text.","evidenceIds":["e9","e10"]},{"text":"The general architect duty of art. 4 of the Act of 20 February 1939 covers the plans and supervision of works for which laws, decrees and regulations impose a prior application for permission to build.","evidenceIds":["e11"]},{"text":"Art. 4 of the Act of 20 February 1939 also lets the governor grant derogations for public institutions and private persons, on a proposal of the municipal executive, and lets a royal decree designate works for which an architect's cooperation is not compulsory; the presence or absence of an architect sentence in points 2° and 4° is therefore not on its own the full answer to whether an architect was or is required.","evidenceIds":["e11","e13"]}],"timing":[{"text":"1 March 2026 to 4 September 2026: points 2° and 4° of arts. 2.1 and 3.1 without an architect condition.","evidenceIds":["e1","e2","e3","e4","e12"]},{"text":"From 5 September 2026: arts. 14 and 15 of the decree of 10 July 2026 add the sentence 'Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen' to points 2° and 4° of arts. 2.1 and 3.1; Codex Vlaanderen dates those articles and the resulting versions of arts. 2.1 and 3.1 from 5 September 2026. Art. 19 gives earlier effect (from 1 January 2025) only to arts. 1, 11, 12, 13 and 16, 2°, so not to arts. 14 and 15.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Read from the Codex Vlaanderen copy of the Flemish government decree of 10 July 2026 (flemish-permit-free-acts-architect-amendment-decree-2026-07-10, numac 2026006258, Gazette 26 August 2026, all 21 article versions read). The decree states no specific entry-into-force date for arts. 14 and 15; 5 September 2026 is the start date Codex Vlaanderen gives them (and the date the Justel consolidation of the permit-free acts decree gives in its footnote), not a quoted rule. No transitional rule for works started before 5 September 2026 and continuing after it was found in the saved texts.","5 September 2026 is the tenth day after the publication in the Belgian Official Gazette of 26 August 2026 counted in calendar days; the rule giving the default entry into force of Flemish Government decrees is not among the archived texts read, so that date rests on the Codex Vlaanderen and Justel dating, not on a quoted rule. The authentic Gazette publication itself is not archived.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched.","No report to the government and no Council of State advice (no. 79.481/1 of 29 June 2026, named in the preamble) on the decree of 10 July 2026 is saved, so the reason for adding the condition was not read.","The conclusion for 1 March to 4 September 2026 rests on the wording of points 2° and 4° and of art. 4 of the 1939 Act only. Whether other rules required an architect for particular works in that period (the general limits of arts. 1.2 to 1.6 of the permit-free acts decree, heritage rules, permit conditions, municipal regulations, contractual or insurance requirements) was not checked, and whether given works are 'stability works' or the building is mainly permitted is a question of fact. The 2010 report on the notification decree said that interior works with stability works needed an architect and therefore could not be exempt (lk-72979cee-72b3-41bc-a522-72c4120461fc); that explanation concerned the old system.","For Flie: this is context for the office on renovation jobs in Flanders. Flie must not decide whether a job needed or needs an architect or a permit; it may record the company's own assessment and the architect named by the client as unvalidated office data. Related: lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2 (art. 2.1), lk-fb7f3634-2929-4dc1-a733-20ca35877d34 (art. 3.1).","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the title now attributes the pending annulment actions to the Codex Vlaanderen publisher note, the basis of the 5 September 2026 date is stated as publisher dating, and the governor derogation and royal-decree exemption power of art. 4 of the 1939 Act are added. The authentic publication, the default commencement rule and the outcome of the annulment proceedings remain unverified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5af706ec-9856-4523-a1bf-4cf1ef270479

- inputSha256: `24801f72f4aed03e47a25886c22d51e9af5bc3b081d79caa7c07bf869cbf46ca`
- dependencyDigests: `{"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e": "7ac71cc125bd883dc731433568bd6366912dd29c6f3f2ce41278f37ce2893132"}`
- passages: flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context), flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-9e1a160f714581b77db80b9a (context), flemish-permit-government-decree-2015/p-229b4b0566810472f3d7fdc1 (cited), flemish-permit-government-decree-2015/p-d69ec717258dcd9637287594 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (context), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (cited), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-6c6a36b30db567d42a2e1770 (context), flemish-permit-government-decree-2015/p-2931f830d6ad47f466890cc0 (cited), flemish-permit-government-decree-2015/p-210790d469a8215ad33e1a72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5af706ec-9856-4523-a1bf-4cf1ef270479","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 153/1 (version from 3 November 2020): applying art. 14/1, fifth paragraph, and by way of derogation from art. 14/1, second paragraph, of the decree of 25 April 2014, notifications (meldingen) are filed digitally; art. 14/1, third paragraph, of that decree lets dossiers that may be filed in French under the language legislation be filed on paper or digitally, and notification form OV-07 states that exception for notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten)."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6677041dea1428e79672609","versionId":"1313490","versionStart":"2017-04-01","quote":"Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De procedures, vermeld in het eerste lid, betreffen :\n1° ...;\n2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;\n3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"7° de meldingsprocedure, vermeld in artikel 97 en 98."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform."}],"actor":{"text":"A person filing a notification (melding) under the decree of 25 April 2014.","evidenceIds":["e1"]},"action":{"text":"Files the notification digitally.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 14/1, second paragraph, of the decree of 25 April 2014 lists the applications, requests, initiatives and notifications that are filed digitally; the fifth paragraph lets the Flemish Government change that list, and art. 153/1 uses that power for all notifications.","evidenceIds":["e1","e2","e4"]},{"text":"Art. 154: an application, request, notification or appeal in the procedures listed in art. 147 can be filed digitally through the omgevingsloket; art. 147 lists among them the notification procedure 'vermeld in hoofdstuk 10 van het voormelde decreet' and that of arts. 97 and 98, and the omgevingsloket gives access to the exchange platform.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Art. 14/1, third paragraph, of the decree of 25 April 2014: by way of derogation from the second paragraph, these dossiers may be filed on paper or digitally when they may be filed in French under the applicable language legislation. Art. 153/1 derogates only from the second paragraph; notification form OV-07 (annexed to this decree, version from 1 December 2025) states that notifications that may be filed in French (facility municipalities) may be filed on paper or digitally.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 153/1 is shown in its version from 3 November 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 14/1 of the decree of 25 April 2014 was read in its version from 18 August 2023 (passage p-0ac10a81…). That its third paragraph also covers the notifications that art. 153/1 adds to the second-paragraph list is how form OV-07 reads it; art. 153/1 does not say so itself. The archive also lists a future version of art. 14/1 without a fixed start date (shown as 3000-01-01) under which all applications and notifications regulated in that decree are filed digitally and the French-language derogation does not appear; its commencement is unknown. Which works or installations require a notification was not examined.","LR5 improvement 2026-12-23: added the French-language derogation of art. 14/1, third paragraph, of the decree of 25 April 2014, the list power of its fifth paragraph, arts. 147 and 154 and the future version of art. 14/1, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b. Merged lk-865e9157-4875-415e-835c-46423b671297 (the same rule taken from the text of form OV-07) into this record and carried over its quotations of the form's digital-filing sentence and French-language exception as form text. The form's structured-fields instruction was not carried over: it is a general form instruction, not part of art. 153/1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 153/1 applies art. 14/1, fifth paragraph, and derogates from its second paragraph; art. 14/1, recorded in the target, holds the list and the French-language derogation."},{"type":"MERGED_FROM","target":"lk-865e9157-4875-415e-835c-46423b671297","evidenceIds":["e5","e6"],"note":"lk-865e9157-4875-415e-835c-46423b671297 stated the same digital-filing rule and the French-language exception from the text of notification form OV-07 (version from 1 December 2025); its two form quotations are carried over as e5 and e6 and the record is merged into this one."}]}
```

## lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c

- inputSha256: `d15ed66d63c9bf7ea6e93cdf5323278487a9d8334ef2aec0812860506b1414b1`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (context), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (cited), flemish-permit-decree-2014/p-2b4c22afa9172f5baf77c1bc (context), flemish-permit-decree-2014/p-d91ce628abcbcabaf9203a23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, first subparagraph, and § 3, first and second subparagraphs (version from 20 August 2026): an environmental permit lapses by law if the permitted urban-development works are not started within two years of the final permit, are interrupted for more than three consecutive years, or the permitted buildings are not wind-tight within five years; it also lapses if a permitted operation does not start, or imposed charges are not carried out, within five years (the charges ground applies to applications filed from 1 January 2024); where only part of a building project is concerned, only the unfinished part lapses, and where only part of the operation of a classified installation or activity is concerned, only that part lapses; the periods can be extended, counted per phase or suspended under other rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:"},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-ee5bdd5c2b1652da4e1b9e70","versionId":"1548812","versionStart":"2026-08-20","quote":"Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte."}],"actor":{"text":"Holder of an environmental permit (omgevingsvergunning) for urban-development acts or for the operation of a classified installation or activity.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The permit lapses by operation of law (van rechtswege) in each listed case, without a decision by the authority.","evidenceIds":["e1"]},"conditions":[{"text":"Where a lapse case concerns only part of the building project, the permit lapses only for the unfinished part; a part counts as finished only if, after demolition of unfinished parts where needed, it can be seen as a separate construction meeting the building-physics requirements.","evidenceIds":["e8"]},{"text":"Where a lapse case of § 1 or § 2 concerns only part of the operation of the classified installation or activity, the permit lapses only for that part.","evidenceIds":["e9"]}],"timing":[{"text":"Start of the permitted urban-development works: within two years of the grant of the final environmental permit.","evidenceIds":["e2"]},{"text":"Execution must not be interrupted for more than three consecutive years.","evidenceIds":["e3"]},{"text":"Permitted buildings must be wind-tight (winddicht) within five years of the final permit.","evidenceIds":["e4"]},{"text":"The operation of a permitted activity or installation must start within five years of the final permit.","evidenceIds":["e5"]},{"text":"Charges (lasten) imposed in the permit must be carried out within five years of the final permit for urban-development acts; this ground applies to permit applications filed from 1 January 2024.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given) and art. 393/1 in its version from 20 August 2026 (Codex version 1548812). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Not cited: § 1, 5° (retail activities within five years) and the matching third subparagraph of § 3, § 2 (lapse of an operating permit after more than five consecutive years of interruption, destruction by fire or explosion, voluntary manure-production stop), §§ 2/1 and 2/2 (retail, vegetation); art. 112 applies this lapse regime to notifications (meldingsakte). The extension of the two-year start period (which also extends the periods of 3° to 6°) and the counting per phase are in lk-b9f100f9-527d-4020-9add-1587b770eb6b (art. 99, § 1, second to fifth subparagraphs); the suspension of the periods is in lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7 (art. 101). A lapse date cannot be derived from the permit date alone without those rules.","The decree does not define in this passage when works count as 'started' or a building as 'wind-tight'; case law and practice on those notions were not researched.","For Flie: a project or site may hold the date of the final permit and reminder dates the company derives from it, as the company's own unvalidated planning data; Flie must not state that a permit is valid or has lapsed.","LR5 improvement 2026-12-23: added the second subparagraph of art. 99, § 3 (lapse limited to the affected part of an operation) and named the records on extension, phases and suspension that change when lapse occurs.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9a679cc0-65bd-4581-98f5-96e2351f7695

- inputSha256: `696d31b4de4bd2a95b0948d4d8e3f67678a649fdda91d545c7f629bc9d61518d`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-9856e452169670efc4733eea (context), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (cited), flemish-permit-decree-2014/p-76e4c6d4c5ae51654ebc23b9 (context), flemish-permit-decree-2014/p-8c9c0d4eed013ddfb5ec081b (context), flemish-permit-decree-2014/p-a77a479231826045aa2c6cc5 (cited), flemish-permit-decree-2014/p-a3e48f4ba13b6778a0ebb9ff (context), flemish-permit-decree-2014/p-6c370962acb60aab9b1f43be (context), flemish-permit-decree-2014/p-5fa12f6fa730a830228e15f3 (cited), flemish-permit-decree-2014/p-9d6194507b1bd2ca50552488 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (cited), flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-3188a82876cc4636881d9417 (context), flemish-permit-decree-2014/p-f9274dbbcf961708418b994e (cited), flemish-permit-decree-2014/p-0ed72058c13c007c47c4b1c8 (context), flemish-permit-decree-2014/p-2390d1505751b65120a93aa3 (cited), flemish-permit-decree-2014/p-fa6f21db0e855a01bb7fcdb2 (cited), flemish-permit-decree-2014/p-0f77dcbe07519063462cf1d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a679cc0-65bd-4581-98f5-96e2351f7695","kind":"obligation","title":"Environmental Permit Decree arts. 32, § 5, 46, § 3, and 66, § 5 (versions from 23 February 2024): for a permit application referred to in arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added, the competent authority may decide only once the acknowledged archaeology note has been delivered; if it is not delivered before the decision period ends, the environmental permit must be refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-a77a479231826045aa2c6cc5","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-5fa12f6fa730a830228e15f3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-0c200269f70319e1d1e85938","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-f9274dbbcf961708418b994e","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-2390d1505751b65120a93aa3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:\n1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;\n2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-fa6f21db0e855a01bb7fcdb2","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"}],"actor":{"text":"The competent authority deciding on an environmental permit application covered by arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added (in the ordinary procedure, the simplified procedure or on appeal).","evidenceIds":["e1"]},"action":{"text":"May decide on the application only once the acknowledged archaeology note (archeologienota waarvan akte is genomen) has been delivered, and must refuse the permit if it has not been delivered before the decision period ends. The text uses the passive 'is bezorgd' and does not say who delivers the note; that the applicant has an interest in its timely delivery is a consequence, not a stated duty.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"If the acknowledged note is not delivered before the period ends, the permit must be refused; the same rule appears in art. 46, § 3 (simplified procedure, period of § 1) and art. 66, § 5 (appeal, periods of §§ 1 to 3).","evidenceIds":["e2","e3","e4"]},{"text":"Ordinary procedure (art. 32, §§ 1 to 3): decision within 105 days, or 120 days when an advice of an environmental permit commission is required, extended once by 60 days by operation of law in the cases of § 2; the start of the period is set in § 3.","evidenceIds":["e5","e6"]},{"text":"Simplified procedure (art. 46, § 1): decision within 60 days.","evidenceIds":["e7"]},{"text":"Appeal (art. 66, §§ 1 to 3): final decision within 120 days when the first instance followed the ordinary procedure, 60 days when it followed the simplified procedure, with the extensions and suspension of §§ 2 to 2/2; the start is set in § 3.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Arts. 32, 46 and 66 are shown in versions from 23 February 2024 (Codex versions 1495836, 1495837 and 1495840). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 stands in the section on the simplified permit procedure (decision on a permit application) and art. 66 in the section on the appeal procedure (decision on the appeal), according to the table of contents of the archived decree. Which applications arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree cover (thresholds, zones) was not read.","Which applications need a notified archaeology note (arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree, with their thresholds and exemptions) is stated in other records, for example lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6 (art. 5.4.1, first to third paragraphs); this record covers only the limit on deciding and the refusal consequence. The periods named in the timing entries are given for orientation; their start rules, extension cases and the effect of procedural incidents were not analysed here.","The archive also holds future versions of arts. 32, 46 and 66 (Codex versions 1513472, 1513473, 1513488 and 1513499) with start date 3000-01-01, the publisher's placeholder for a date still to be set; the versions of arts. 46 and 66 are shown only as '...' and the two art. 32 fragments read concern the decision on an environmental impact or safety report. They are not covered here. A future version of Immovable Heritage Decree art. 5.4.4 on deciding such applications, also with an unset date, is stated in lk-f82ea037-9697-4344-ae9c-89892ed720d8.","For Flie: a project may record that an archaeology note is needed and when it was acknowledged, as company-entered data; Flie does not decide whether a note is required.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the actor is now the competent authority (the text does not say who delivers the note), the decision periods of each procedure are bound to arts. 32, 46 and 66, and the future placeholder versions are named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b9f100f9-527d-4020-9add-1587b770eb6b

- inputSha256: `faa2e594a82ebc1fd9d5646747be6f7dfe8a362aeeacee322a93880d47d554b9`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9f100f9-527d-4020-9add-1587b770eb6b","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, second to fifth subparagraphs (version from 20 August 2026): at the holder's request the two-year start period can be extended by two years if the holder shows that non-execution results from an external cause not attributable to him; the request must be sent by secured mail at least three months before the original two-year period ends, on pain of lapse; the authority refuses only for lack of such a cause or conflict with since-changed planning or subdivision rules, and a missing decision by the end of the original period counts as approval; an approved extension also extends the periods of the first subparagraph, points 3° to 6° (the five-year periods), by two years, but the text does not list the three-year interruption period of point 2°; where the permit expressly mentions phases, the two-, three- and five-year periods are counted per phase, those of the second and later phases from the start date of the phase concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"Die overheid weigert de aanvraag van de verlenging alleen als:\n1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;\n2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"}],"actor":{"text":"Holder of the environmental permit (vergunninghouder), who files the request with the authority that granted the permit.","evidenceIds":["e1","e2"]},"action":{"text":"May request a two-year extension of the period for starting the permitted urban-development works.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The holder shows that the works were not carried out because of an external cause (vreemde oorzaak) not attributable to him.","evidenceIds":["e1"]}],"exceptions":[{"text":"The authority refuses only if there is no such external cause or if the requested and permitted acts conflict with planning or subdivision rules that have since changed.","evidenceIds":["e3"]}],"timing":[{"text":"The request is filed by secured mail (beveiligde zending) at least three months before the original two-year period ends, on pain of lapse.","evidenceIds":["e2"]},{"text":"The authority sends its decision at the latest on the day the original two-year period ends; without a decision the extension is deemed approved.","evidenceIds":["e4"]},{"text":"Separate rule of the fifth subparagraph, not a condition of the extension: if the permit expressly mentions the phases of the building project, the two-, three- and five-year lapse periods of the first subparagraph are counted per phase, and for the second and later phases from the start date of the phase concerned; the text says nothing more on the first phase.","evidenceIds":["e5"]}],"quantities":[{"text":"Extension of two years; an approved extension also extends the periods of § 1, first subparagraph, 3° to 6° (wind-tight, operation, retail, charges) by two years; point 2° (interruption for more than three consecutive years) is not among the listed periods.","evidenceIds":["e1","e4","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The lapse grounds themselves are in the companion proposition on art. 99, § 1, first subparagraph; the suspension grounds of art. 101 are separate. What counts as an external cause was not researched.","No extension follows from delay alone: the holder must request it in time and show an external cause not attributable to him. Whether the suspension grounds of art. 101 affect the calculation was not researched.","For Flie: an office reminder could be derived from the final permit date (two years minus three months), shown as the company's own planning aid; Flie must not file the request or claim that an extension was granted or deemed granted.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the extension consequence is bound to points 3° to 6° (not the interruption period of 2°), and the per-phase counting rule is moved from the conditions to a separate timing entry with the first and later phases distinguished.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e

- inputSha256: `7ac71cc125bd883dc731433568bd6366912dd29c6f3f2ce41278f37ce2893132`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e","kind":"obligation","title":"Environmental Permit Decree art. 14/1 (version from 18 August 2023), with art. 153/1 of the Flemish Government decree of 27 November 2015 (version from 3 November 2020): applications, requests, ex officio initiatives and notifications concerning Flemish or provincial projects, projects not exempt from an architect's cooperation, the operation of a classified installation or activity, the subdivision of land and subdivision changes that alter plot boundaries are filed digitally, and art. 153/1 makes all notifications digital; dossiers that may be filed in French under the language legislation may be filed on paper or digitally; when the authority finds that parts of a paper application, request, notification or administrative appeal were drafted digitally, it may ask the applicant, requester, notifier or appellant to provide them digitally, and they comply without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"Als de bevoegde overheid vaststelt dat bepaalde stukken van een analoog ingediende aanvraag, verzoek, melding of administratief beroep digitaal zijn opgesteld, dan kan zij de aanvrager, verzoeker, melder of beroepsindiener verzoeken deze stukken digitaal te bezorgen. Dezen gaan onverwijld op een dergelijk verzoek in."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen. Zij kan ook nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het door Vlaanderen ter beschikking gestelde digitaal systeem, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen."}],"actor":{"text":"Applicant, requester or notifier in an environmental permit procedure, the authority for ex officio initiatives, and, for the request to provide digitally drafted documents, also a person who filed an administrative appeal on paper.","evidenceIds":["e1","e3"]},"action":{"text":"Files the listed applications, requests, ex officio initiatives and notifications digitally; notifications are filed digitally in all cases under art. 153/1 of the Government decree of 27 November 2015.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Art. 153/1 of the Flemish Government decree of 27 November 2015 (version from 3 November 2020), applying art. 14/1, fifth paragraph, and by way of derogation from its second paragraph, requires notifications (meldingen) to be filed digitally, beyond the categories of the list; see lk-5af706ec-9856-4523-a1bf-4cf1ef270479.","evidenceIds":["e4"]},{"text":"The Flemish Government may change the list of the second paragraph (fifth paragraph of art. 14/1), and may set further rules for outages of the digital system, suspending or extending procedural periods for their duration; these are enabling powers, not automatic effects.","evidenceIds":["e5"]}],"exceptions":[{"text":"Dossiers that may be filed in French under the language legislation may be filed on paper or digitally.","evidenceIds":["e2"]}],"timing":[{"text":"When the authority asks, the applicant, requester, notifier or appellant who filed on paper provides the digitally drafted documents digitally without delay (onverwijld).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 14/1 is shown in its version from 18 August 2023 (Codex version 1479317). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 153/1 refers to the fifth paragraph of art. 14/1, which in the version from 18 August 2023 is read as the Government's power to change the list (e5); whether the French-language paper option of the third paragraph still applies to notifications made digital by art. 153/1 is not settled by the texts read. The Government may also set rules for outages of the digital system and then suspend or extend procedural periods; this is an enabling power, not an automatic extension, and the implementing rules were not researched.","The archive also holds a future version of art. 14/1 (Codex version 1513320) with start date 3000-01-01, the publisher's placeholder for a date still to be set, under which all applications and notifications regulated by the decree are filed digitally; it is not covered here.","The digital system (the Omgevingsloket) and the Flemish Government's further rules were not researched; the Government may change the list. Which projects are exempt from an architect's cooperation is set by other rules (architect-exemption decree).","For Flie: Flie does not file permit applications; a project may hold the company's reference to an Omgevingsloket dossier as office data.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the actor now includes ex officio initiatives and the appellant named in the fourth paragraph, art. 153/1 of the Government decree (all notifications digital) is added with a cross-reference, the outage power is stated as enabling only, and the future placeholder version is named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d00297ce-8b00-49bd-b636-0989a40a2161

- inputSha256: `2a7914bf3ce09927e33b109f35dd2c50854d035be5aecb5b6ef3c8dbc1d97b90`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-91bef2037fdc781c4c7f8a9b (context), flemish-permit-decree-2014/p-aaf7a43a8c67347255d1795a (cited), flemish-permit-decree-2014/p-6013a581d810fb30d3308212 (cited), flemish-permit-decree-2014/p-46771a9dc3f2b05ce4723aa3 (context), flemish-permit-decree-2014/p-486431e605800772d58b67e5 (context), flemish-permit-decree-2014/p-61b929ef99b3b85b3066adb3 (cited), flemish-permit-decree-2014/p-2fee2248ac7d0e19526ef05a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d00297ce-8b00-49bd-b636-0989a40a2161","kind":"deadline","title":"Environmental Permit Decree arts. 111 (version from 3 November 2020) and 112: the competent authority checks whether notified acts or an operation are subject to notification and not prohibited, and decides within twenty days if the notification concerns only a third-class operation and within thirty days in other cases, counted from the day after the notification; if no decision is taken and notified in time, the notification is deemed acknowledged; the project may be carried out from the day after service of the acknowledgement (meldingsakte) or after the decision period expires, and the lapse rules of arts. 99 and 101 apply to the acknowledgement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:\n1° artikel 5.4.3, § 3, van het DABM;\n2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:\n1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;\n2° dertig dagen in alle andere gevallen."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-61b929ef99b3b85b3066adb3","versionId":"1254650","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.\nIn afwijking van artikel 112 mag de exploitatie worden voortgezet."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis."}],"actor":{"text":"Person who made a notification (melding) of urban-development acts or of the operation of a classified installation or activity.","evidenceIds":["e4","e5"]},"action":{"text":"May carry out or operate the notified project only from the day after service of the acknowledgement, or from the day after the decision period expired if the notification is deemed acknowledged.","evidenceIds":["e5"]},"conditions":[{"text":"The competent authority mentioned in art. 107 checks whether the notified acts or operation 'meldingsplichtig zijn of niet verboden zijn' (are subject to notification or are not prohibited) under or by virtue of DABM art. 5.4.3, § 3, or VCRO arts. 4.2.2, § 1, and 4.2.4.","evidenceIds":["e1"]}],"exceptions":[{"text":"An operator whose classified installation or activity became notifiable through an addition to or change of the classification list informs the competent authority mentioned in art. 107 of the existing operation within six months counted from the day after the date of entry into force of that addition or change and, by way of derogation from art. 112, may continue it (art. 110).","evidenceIds":["e7"]}],"timing":[{"text":"Decision within twenty days for a notification concerning only a third-class classified installation or activity, thirty days in all other cases, counted from the day after the notification; the authority informs the notifier within the same period.","evidenceIds":["e2","e3","e8"]},{"text":"Without a decision taken and notified within that period, the notification is deemed acknowledged (geacht te zijn geakteerd).","evidenceIds":["e4"]},{"text":"The lapse rules of arts. 99 and 101 apply to the acknowledgement by analogy (art. 112, second paragraph); this covers the whole lapse regime of those articles, and how each lapse ground and suspension applies to a notification was not researched.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 111 is shown in its version from 3 November 2020 (Codex version 1376588) and art. 112 in its version from 3 November 2020 (Codex version 1376589, no end date given); art. 112 (p-6013a581d810fb30d3308212) is outside this batch and cited as context. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 110 (p-61b929ef99b3b85b3066adb3, version from 23 February 2017, with a placeholder future version not covered here) is cited for the one derogation from art. 112 found in the chapter on notifications.","The archive also holds future versions of art. 110 (Codex version 1513573) and art. 111 (Codex version 1513574) with start date 3000-01-01, the publisher's placeholder for a date still to be set. The future art. 111 sets a single thirty-day decision period (no twenty-day period for third-class operations); the future art. 110 lets the operation continue, where applicable, until the notification is acknowledged instead of the present derogation from art. 112. They are not covered here.","Which urban-development acts require a notification instead of a permit is set by the Flemish Government (VCRO art. 4.2.2 as replaced by art. 297 of this decree) and was not researched here (the consolidated VCRO art. 4.2.2, version from 1 March 2026, is stated in lk-d693286c-20be-4ac9-8075-12d1a990b289); the notification-acts decree of 16 July 2010 is in another research batch.","For Flie: a site record could keep the notification date, the acknowledgement date or the computed end of the decision period as company-entered data; Flie must not treat a notification as acknowledged by itself.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the art. 110 exception now states its trigger (six months from the day after entry into force of the change of the classification list) and authority, the check of art. 111 keeps the text's 'or', the duty to inform within the same period is added, the art. 112 analogy is no longer reduced to the two-year start period, and the main differences of the future placeholder versions are stated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad

- inputSha256: `fc9a4c32c0060ba1d8fe84586062ae6aeacc08bbf7ab4183c845153f5312e361`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-988dc4c72408495f3856d134 (context), flemish-permit-decree-2014/p-e94f33cee78e11eff55837ee (cited), flemish-permit-decree-2014/p-09737c60d8985ff9d9cdce5a (context), flemish-permit-decree-2014/p-b61ad2b39abea164f53e6f87 (context), flemish-permit-decree-2014/p-07e8b00b06f43ccf494c63df (cited), flemish-permit-decree-2014/p-5d23a5c972c481915d0e78b4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad","kind":"prohibition","title":"Environmental Permit Decree art. 55 (version from 23 February 2017): an organised administrative appeal suspends the execution of the contested decision until the day after service of the decision in last administrative instance; it does not suspend a permit for continued operation of a classified installation or activity applied for at least twelve months before the end date of the permit, a permit for operation after a trial period (art. 69), or a permit for an operation that became permit-bound through a change of the classification list","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:\n1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;\n2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;\n3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-07e8b00b06f43ccf494c63df","versionId":"1254595","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu."}],"actor":{"text":"Permit holder (or anyone relying on the contested decision) whose permit decision is contested by an organised administrative appeal.","evidenceIds":["e1"]},"action":{"text":"The contested decision cannot be executed while the appeal suspends it: the appeal suspends its execution until the day after the date of service of the decision in last administrative instance. Framing this as a prohibition addressed to the holder is a consequence of the suspensive effect, not the text's own wording.","evidenceIds":["e1"]},"conditions":[{"text":"The trial-period case refers to art. 69: a trial permit for the operation of a classified installation or activity of a project needing no permit-bound urban-development act, for at least six months and at most two years.","evidenceIds":["e3"]}],"exceptions":[{"text":"The appeal does not suspend a permit for continued operation applied for at least twelve months before the permit's end date, a permit for operation after a trial period, or a permit for an operation that became permit-bound through a change of the classification list.","evidenceIds":["e2"]}],"timing":[{"text":"Suspension lasts until the day after the date of service (betekening) of the decision in last administrative instance.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 55 is shown in its version from 23 February 2017 (Codex version 1254580). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 55 (Codex version 1513497) with start date 3000-01-01, the publisher's placeholder for a date still to be set; it keeps only the sentence that the administrative appeal suspends execution and no longer lists the three non-suspensive cases. The placeholder dates (start 3000-01-01, end 2999-12-31 of the present version) are not operative dates. The future text is not covered here.","The rule concerns only the execution of the decision contested by the appeal; it is not a general ban on other works. Who may appeal, the appeal period, effective filing and service (arts. 52 to 54 and the procedural rules) and any other legal constraint on starting works were not established here.","The appeal period and the persons who may appeal (arts. 52 to 54, among them the applicant, the concerned public and advisory bodies) were read as context but not cited; an annulment appeal to the Council for Permit Disputes is not covered by this article.","For Flie: a project may record that an appeal is pending, as company-entered information; Flie must not decide whether works may start.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the action now states the suspensive effect in the text's terms, the art. 69 trial permit is bound with evidence, the narrow scope is stated, and the future placeholder version's omission of the three derogations is named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-236bb62c07b42eac8ea5d508 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.1.[1 [2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw [3 of de betrokken hoofdzakelijk]3 vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° [4 de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2016-07-15/42, art. 10, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 668, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8d9f5c361efa5e4b5b131b6d (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(3)<BVR 2024-06-07/26, art. 7, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 6, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-f9d51ed3810aca06b209473a (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.2.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2017-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 10, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 7, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e586142a503bf3c9bab36661 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
```

### flemish-permit-free-acts-decree-2010-07-16 p-999d1597d3f5001aec0d828a (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 11, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 8, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8480e827bb4a07e1d8e9a372 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.4.[1 De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.]1
[2 "6° het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 13, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2023-02-10/14, art. 15, 019; Inwerkingtreding : 02-10-2023>
(3)<BVR 2024-06-07/26, art. 8, 021; Inwerkingtreding : 24-08-2024>
HOOFDSTUK 5. [1 - Land- en tuinbouw]1
----------
(1)<BVR 2014-01-17/15, art. 4, 004; Inwerkingtreding : 28-02-2014>
[1 Art. 5.1.][1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
[2 1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of [5 wordt niet afgevoerd van het eigen terrein]5;
c) de constructies zijn niet gelegen in [4 een van de volgende gebieden:
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-5bdd3ceba6c2aa7471c5fa5c (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 27 november 2015 en 7 juni 2023, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° in punt 7/2° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
6° in punt 8° wordt de zinsnede “vermeld in punt 8°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3 van dit besluit”;
7° punt 8°/1 wordt opgeheven;
8° aan punt 10° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-96fa612104af220317177dd4 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 3.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 3.1, 1° tot 5°” vervangen door de zinsnede “artikel 3.1, 1° tot en met 5°”;
2° er wordt een punt 4° toegevoegd, dat luidt als volgt:
“4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-9385cba007452095d9522776 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van voor het publiek toegankelijke vogelkijkhutten , met een oppervlakte van maximum zes vierkante meter en een maximale hoogte van zes meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0642fcdaf89b6abda839df3c (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volgende handelingen in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen:
1° gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan;
2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;
3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting
4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° toegangspoorten en open afsluitingen tot een hoogte van twee meter;
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt en voor zover het hemelwater dat op de niet-overdekte constructies valt, niet wordt afgevoerd van het eigen terrein. De overloop van een zwembad mag worden aangesloten op de riolering. Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;
8°/1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in de tuin, op een gevel of op een plat dak, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;
9° de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in artikel 12/1.3;
9°/1 ...;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. De maximale hoogte is beperkt tot 3,5 meter; Het hemelwater dat op de bijgebouwen valt, wordt niet afgevoerd van het eigen terrein;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet zichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e07906a3f54ffa68effa23da (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen.
14° gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-9577bc8fee6fbbd1487ca55a (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Gewijzigd toepassingsgebied stedenbouwkundige vrijstellingen en meldingen
Sinds de totstandkoming van zowel het Vrijstellingenbesluit1 als het Besluit Meldingen2, zijn deze besluiten één keer grondig gewijzigd, nl. met een besluit van 15 juli 2016. Andere wijzigingen waren eerder punctueel van aard. Het in vraag stellen van het onderliggend systeem kwam daarbij nooit aan de orde.
Meer dan tien jaar nadat bovenvermelde indeling in werking trad, drong een nadenken over dit systeem zich op. Door de verschillende afzonderlijke wijzigingen, bleek het onderscheid tussen wat vrijgesteld, wat meldingsplichtig en wat (niet-)vergunningsplichtig is, niet steeds helder.
Bijgevolg werden reeds keuzes naar voor geschoven in de Mededeling aan de Vlaamse Regering betreffende de "Conceptnota bijsturing van de regelgeving inzake de omgevingsvergunning"3.
Daarnaast bekrachtigde de Vlaamse Regering op 17 mei 2024 het Verzameldecreet Omgeving 20244.
In uitvoering van de conceptnota, voorzag dit decreet in een wijziging van het toepassingsgebied van vrijstellingen en meldingen bij stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.5 Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact6.
De memorie van toelichting bij het Verzameldecreet Omgeving 20247 gaf reeds aan dat de herijking van het systeem van vrijgestelde en meldingsplichtige handelingen [en de vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau] gepaard zou gaan met een aanpassing van Vrijstellingenbesluit en het Besluit Meldingen.
De memorie geeft aan dat de melding als eenvoudig instrument thans zijn meerwaarde grotendeels lijkt verloren te hebben, terwijl een melding nog steeds de opmaak van een plan - al dan niet met architect - en de samenstelling van een dossier vereist. Daarom wordt het instrument van de melding voor stedenbouwkundige handelingen geheroriënteerd naar tijdelijke handelingen waarvoor een melding aangewezen is.
De wijzigingen rond meldingen (artikel 4.2.2 VCRO) moeten samen gelezen worden met de wijzigingen rond vrijgestelde stedenbouwkundige handelingen (artikel 4.2.3 VCRO)
Deze herijking brengt een verschuiving met zich mee van stedenbouwkundige handelingen, die thans via meldingsplicht geregeld worden, richting vrijstelling of richting vergunningsplicht.
Naast de decretaal voorziene meldingsmogelijkheid voor zorgwonen, wordt de melding voorbehouden voor tijdelijke handelingen.
Dat betekent ook dat de permanente handelingen, die momenteel in het Besluit Meldingen zijn opgenomen, ofwel opgenomen worden in het Vrijstellingenbesluit, ofwel vergunningsplichtig worden.
Dit heeft tot gevolg dat een aantal definities niet langer opgenomen worden, aangezien de termen in kwestie niet langer opgenomen zijn in het Besluit Meldingen.
2. Bespreking van de handelingen die niet langer opgenomen worden in het besluit Meldingen
=> Oud artikel 2.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden binnen in hoofdzakelijk vergunde of vergund geachte gebouwen.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen. Ze worden bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit.
=> Oud artikel 3.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-2a0260a992b8ec440126864a (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Dit artikel voorzag een meldingsmogelijkheid voor handelingen met stabiliteitswerken die uitgevoerd worden aan zijgevels, achtergevels en daken van hoofdzakelijk vergunde of vergund geachte gebouwen.
Ook hier betreft het permanente handelingen, die worden vrijgesteld gelet op de geringe impact en omvang van de handelingen. Dit artikel wordt bijgevolg verwijderd uit het Meldingsbesluit en opgenomen in het Vrijstellingenbesluit. Er wordt toegevoegd dat de energieprestatiewaarde van het gebouw in kwestie niet mag verslechteren.
=> Oud artikel 4.
Dit artikel voorzag dat
"Voor de oprichting van bijgebouwen die aangebouwd zijn aan de hoofdzakelijk vergunde of vergund geachte woning, wordt de vergunningsplicht vervangen door een verplichte melding als aan de volgende voorwaarden voldaan is.
1° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
2° het aantal woongelegenheden blijft ongewijzigd;
3° de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen bedraagt maximaal 40 vierkante meter;
4° de gebouwen worden geplaatst in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen;
5° de hoogte is beperkt tot 4 meter.
In afwijking van 4°, mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw ook opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. Voor de toepassing van dit artikel worden als bijgebouwen beschouwd: de fysiek aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw.".
Dit is een permanente handeling. Uit contacten met lokale besturen blijkt dat ze het vaakst bij deze melding een weigering van aktename moeten verrichten.
Een opname in het Vrijstellingenbesluit is dan ook niet aangewezen.
Burgers zouden onwetend talrijke overtredingen begaan, die vaak ook niet regulariseerbaar zouden blijken te zijn, wegens strijdigheid met lokale voorschriften of voorschriften van verkavelingen. Dit leidt tot rechtsonzekerheid en moeilijkheden bij een latere verkoop van de woning.
Om de burgers te beschermen en meer rechtszekerheid te scheppen is het dan ook aangewezen om deze constructies vergunningsplichtig te houden. Deze vergunningsprocedure zal quasi steeds verlopen zonder openbaar onderzoek. De vertraging die op zal treden door van een meldingsprocedure over te schakelen op een vergunningsprocedure is dan ook eerder beperkt.
=> Oud artikel 5.
Dit artikel voorzag een meldingsmogelijkheid voor handelingen in zeehavengebied.
Het verschil met de handelingen in zeehavengebied die vrijgesteld zijn (art. 4.1 t.e.m. art. 4.4 Vrijstellingenbesluit) is zeer miniem, en heeft enkel betrekking op de maximale (grond)oppervlakte.
Omwille van de eenvoud worden dan ook niet langer 2 regelingen voorzien, nl. vrijstellingen & meldingen, maar slechts 1 regeling, een vrijstelling.
De bespreking van de overheveling van meldingsplichtige naar vrijgestelde handelingen in het licht van het standstill-beginsel van artikel 23 van de Grondwet gebeurt in het verslag bij het huidig wijzigingstraject m.b.t. het Stedenbouwkundig Vrijstellingenbesluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-2cace99cd11983f6afba920a (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Punt 7°
Er wordt verduidelijkt dat een zijgevel niet gericht is naar een voorliggende weg.
Punt 8°
Er wordt een definitie van projectzone toegevoegd. De projectzone is het gebied waar de van de gehele, van vergunning vrijgestelde stedebouwkundige handeling, wordt opgetrokken. De projectzone kan verschillende percelen omvatten.
HOOFDSTUK 2 Handelingen in, aan en bij woningen
Artikel 2. (artikel 2.1 Vrijstellingenbesluit)
Punt 1° (art. 2.1, 2° Vrijstellingenbesluit)
Momenteel geldt er een vrijstelling voor “handelingen zonder stabiliteitswerken en zonder wijziging van het fysiek bouwvolume aan zijgevels, achtergevels en daken”.
Hier worden drie inhoudelijke wijzigingen aangebracht aan de vrijstelling voor zijgevels, achtergevels en daken.
Bij besluit van de Vlaamse Regering van 6 juni 2024 werd het aanbrengen van isolatie aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt, vrijgesteld van vergunning; onder verwijzing naar de Vlaamse langetermijn-renovatiestrategie voor gebouwen 2050. Hierbij worden geen voorwaarden voorzien naar soort afwerking, materialen, uitzicht,… Men kan dus, in geval van vrijgesteld isoleren, een voorgevel veranderen van gevelsteen in crepi of omgekeerd.
Echter, dit had echter het ongewenste gevolg dat men wel de voorgevel van uitzicht kon wijzigen indien men isolatie aanbracht, maar dat dit vergunningsplichtig is zonder isolatiewerken.
Bijgevolg en ten eerste wordt deze vrijstelling uitgebreid naar àlle gevels, niet louter de zij- en achtergevels.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld van de vergunningsplicht gelet op de geringe impact en omvang van de handelingen.
Punt 2° (art. 2.1, 2/1° Vrijstellingenbesluit)
Zoals aangegeven is sinds de inwerkingtreding van het besluit van de Vlaamse Regering van 7 juni 2024 het aanbrengen van isolatie aan de buitenzijde van gevels en daken vrijgesteld van de vergunningsplicht.
Door de formulering rees bij sommigen de vraag of de afwerking inbegrepen was in de vrijstelling. Vanzelfsprekend was het de bedoeling om de afwerking mee vrij te stellen, zoniet heeft de vrijstelling geen zin. Dit wordt dan ook verduidelijkt. De afwerking kan ook in een ander gevelmateriaal zijn dan de oorspronkelijke gevel had. Het betreft niet enkel de afwerking van de vlakke wand, maar ook van de randen.
Daarnaast voorziet dit punt tevens dat de vrijstelling voor het aanbrengen van isolatie niet geldt voor bepaalde erfgoedpanden. Voortaan worden de uitzonderingen op de vrijstellingen inzake erfgoed gebundeld in artikel 2.2, 6° Vrijstellingenbesluit. Gelet op die bundeling, wordt de uitzondering voor erfgoed hier opgeheven.
Punt 3° (art. 2.1, 3° Vrijstellingenbesluit)
Huidig artikel 2.1, 3° handelt over zonnepanelen of zonneboilers op een plat dak of iets boven de dakrand, en zonnepanelen of zonneboilers geïntegreerd in het hellende dakvlak.
Sinds 17 april 2025 zijn ook stekkerzonnepanelen toegelaten in Vlaanderen. Deze zonnepanelen kunnen worden bevestigd aan gevels of aan balkonafsluitingen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-4855c3f73881fb555dd4389d (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Hoewel deze aanzien kunnen worden als gebruikelijke technische constructies wordt thans een specifieke vrijstelling voorzien, om alle twijfel weg te nemen.
Punt 4° (art. 2.1, 4° Vrijstellingenbesluit)
Voortaan worden alle binnenverbouwingen (zonder functiewijziging of wijziging van het aantal woongelegenheden) vrijgesteld van vergunning. De binnenverbouwingen met stabiliteitsaspecten worden dus van het Besluit Meldingen naar het Vrijstellingenbesluit overgeheveld.
Hoewel dit permanente handelingen zijn, worden deze vrijgesteld gelet op de geringe impact en omvang van de handelingen.
Punt 5° (art. 2.1, 8° Vrijstellingenbesluit)
Artikel 2.1, 8°, bevat de vrijstelling voor de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Ook warmtepompen en airco’s worden beschouwd als niet-overdekte constructies, en zouden in zij- en achtertuin tot op 1 meter van de perceelsgrens geplaatst kunnen worden.
Sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 geldt een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur.
Deze twee meter werd ingegeven vanuit de bekommernis om geluidsoverlast in te perken.
Om te voorkomen dat bovengrondse onderdelen van warmtepompen en airco’s in zij- of achtertuin toch geplaatst zouden worden op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, wordt expliciet voorzien dat de vrijstelling voor de plaatsing van niet-overdekte constructies niet geldt voor die bovengrondse onderdelen.
Op die manier wordt ook hier rekening gehouden met mogelijke geluidshinder.
Bovendien is de plaatsing ervan binnen gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen of aan niet-beschermde maar in de vastgestelde inventaris van bouwkundig erfgoed-opgenomen gebouwen niet vrijgesteld (zie artikel 2.2, 6°)
Punt 6° (art. 2.1, 8/1° Vrijstellingenbesluit)
Zoals aangegeven geldt er sinds voormeld besluit van de Vlaamse Regering van 6 juni 2024 een afzonderlijke vrijstelling voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s.
Dit betekent echter niet dat zij niet langer beschouwd zouden worden als een gebruikelijke technische constructie, die onder voorwaarden vrijgesteld zijn (zie artikel 2.1, 14°).
Sommigen zouden echter van oordeel kunnen zijn dat aangezien warmtepompen en airco’s letterlijk vermeld zijn in punt 8°/1, een plaatsing op het plat dak niet langer vrijgesteld zou zijn .
Om hierover geen discussie te laten bestaan, wordt de plaatsing op een plat dak expliciet vrijgesteld in punt 8°/1.
Daarnaast wordt niet langer gesproken over ‘in een voortuin, een zijtuin en een achtertuin’ maar over ‘de tuin’ – waardoor elk soort tuin gevat wordt.
Idem voor gevel, ook hierdoor wordt elk soort gevel gevat (plaatsing tegen de voorgevel kon immers ook op basis van artikel 2.1, 14°).
Punt 7° en 8° (art. 2.1, 9° en 9°/1 Vrijstellingenbesluit)
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e692e8f95ca8cde8928c88f7 (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Punt 9° en 9°/1, van artikel 2.1 Vrijstellingenbesluit gaan over vergunningsplichtig blijven van overwelven of inbuizen van grachten en waterlopen, behalve in geval van een overwelving of inbuizing van een baangracht (onder bepaalde voorwaarden).
De vrijstelling voor inbuizing of overwelving van baangrachten geldt in volgende gevallen:
Aan en bij hoofdzakelijk vergunde of vergund geachte woningen (artikel 2.1, 9° en 9°/1 )
Dus niet voor onbebouwde percelen of nog niet vergunde woningen
Aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen (artikel 3.1, 8° en 8/1°)
Dus niet voor onbebouwde percelen of nog niet vergunde gebouwen
Toegang tot agrarische bedrijfsgebouwen en percelen voor land- en tuinbouw in agrarisch gebied (artikel 5.2, 3° en 3°/1)
Dus niet voor een landbouwperceel gelegen in een niet agrarische bestemming.
In welbepaalde plannen (o.a. landinrichtingsprojecten, natuurinrichtingsprojecten, beheer-plannen, ruilverkavelingen) (artikel 6.2 )
Toegang tot installaties van algemeen belang (artikel 11.7)
Bedoeling van de regeling was om de noodzakelijke toegang naar een woning of gebouw of terrein te vrijwaren, zij het voor baangrachten.
Gezien deze doelstelling niet helemaal bereikt wordt, wordt thans de vrijstelling voor het overwelven of inbuizen van een baangracht opgenomen in hoofdstuk 12/1, zodat deze niet gekoppeld is aan een welbepaald gebouw of gebied.
Vandaar dat punt 9°/1 wordt opgeheven, en de verwijzing in punt 9° wordt aangepast.
Punt 9° (art. 2.1, 14° Vrijstellingenbesluit)
Daar artikel 2.1, 3° Vrijstellingenbesluit de vrijstelling bevat voor de plaatsing van zonnepanelen en zonneboilers en punt 8/3° deze inzake de bovengrondse onderdelen van warmtepompen en airco’s, worden zonnepanelen, zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s uitgesloten van de vrijstelling, opgenomen in punt 14° (vrijstelling voor gebruikelijke technische constructies aan of op een woning).
Dit heeft tot gevolg dat bij plaatsing op een plat dak de afstand van twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur geldt.
Artikel 3. (artikel 2.2 Vrijstellingenbesluit)
Punt 1°
Door de wijziging van artikel 2.2 bij besluit van 7 juni 2024 is er in artikel 2.2 sprake van zowel “tot” als “tot en met”.
Voor deze wijziging was er alleen sprake van ‘tot’, waarbij dit gelezen werd als ‘tot en met’.
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

### architect-profession-act-1939-02-20 p-be6b9043b17948e01a76cc64 (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Art. 4. De Staat, de provincies, de gemeenten, de openbare instellingen en de particulieren moeten een beroep doen op de medewerking van een architect voor het opmaken van de plans en de contrôle op de uitvoering der werken, voor welke door de wetten, besluiten en reglementen een voorafgaande aanvraag om toelating tot bouwen is opgelegd.
Wat betreft de openbare instellingen en de particulieren, mogen er afwijkingen toegestaan worden door den Gouverneur, op voorstel van het Schepencollege der gemeente, waar de werken moeten uitgevoerd worden.
Bij een koninklijk besluit worden de werken aangeduid waarvoor de medewerking van een architect niet verplichtend zal zijn.
```

### architect-profession-act-1939-02-20 p-87223fdbb060612463d5769a (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Art. 5. <W12-06-69, Enig artikel> De ambtenaars en beambten van de Staat, de provincies, de gemeenten en de openbare instellingen mogen, buiten hun functies niet als architect optreden.
Van die bepaling wordt afgeweken ten behoeve van de architecten die een der voornoemde hoedanigheden slechts verkrijgen op grond van een onderwijstaak voor een vak dat verband houdt met de architectuur of de bouwtechniek.
(Van die bepaling wordt eveneens afgeweken ten voordele van de architecten-ambtenaren die de plannen van hun persoonlijke woning willen opstellen en ondertekenen en toezicht willen uitoefenen op de desbetreffende bouwwerken.) <W02-04-76, Enig artikel>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-8ad178910dd10b6d4d08324b (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
In artikel 23, §1, van het besluit van de Vlaamse Regering van 7 mei 2021 tot uitvoering van diverse bepalingen uit de wet van 28 december 1967 betreffende de onbevaarbare waterlopen en tot wijziging van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft het toezicht op de naleving van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, wordt het eerste lid opgeheven.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-bdb6328e58f4f655ae2c666b (cited by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e5b9988c96211d03e3368f6b (context by lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-ea88ce358a89afbddf8f88a2 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
De algemeen directeur kan alleen personen als waarnemende gemeentelijke omgevingsambtenaar aanwijzen die houder zijn van een diploma dat toegang geeft tot niveau A of B.
Daarnaast kan de algemeen directeur ook personen die houder zijn van een diploma dat toegang geeft tot niveau C, als waarnemende gemeentelijke omgevingsambtenaar aanwijzen. Deze personen moeten op het ogenblik van hun aanwijzing wel betrokken zijn bij de uitvoering van de gemeentelijke taken inzake ruimtelijke ordening of leefmilieu.
Een aanwijzing als waarnemend gemeentelijk omgevingsambtenaar kan maximaal achttien maanden duren.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit
OV-04-191001
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
U kunt met dit formulier een melding indienen van:
- de overdracht van een milieuvergunning;
- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.
Een loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden.
Hoe vult u dit formulier in?
De aanvraag bestaat uit:
een hoofdformulier: dit aanvraagformulier;
een nevenformulier: de addenda.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij uw aanvraag moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
```

### flemish-permit-decree-2014 p-319ec940cf677ae41494fea4 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
...
```

### flemish-permit-decree-2014 p-0ac10a81ee6d0f7df915f403 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
De procedures, vermeld in dit decreet, en de procedures die door dit decreet in andere decreten gewijzigd of ingevoerd worden, kunnen geheel of gedeeltelijk digitaal verlopen, conform de regels die de Vlaamse Regering bepaalt.
De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:
1° Vlaamse projecten;
2° provinciale projecten;
3° projecten die niet zijn vrijgesteld van de medewerking van een architect;
4° de exploitatie van een ingedeelde inrichting of activiteit;
5° het verkavelen van gronden;
6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt.
In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend.
Als de bevoegde overheid vaststelt dat bepaalde stukken van een analoog ingediende aanvraag, verzoek, melding of administratief beroep digitaal zijn opgesteld, dan kan zij de aanvrager, verzoeker, melder of beroepsindiener verzoeken deze stukken digitaal te bezorgen. Dezen gaan onverwijld op een dergelijk verzoek in.
De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen. Zij kan ook nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het door Vlaanderen ter beschikking gestelde digitaal systeem, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen.
De Vlaamse Regering kan nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het interne digitale dossierbehandelingssysteem van een gemeente, een provincie of het Vlaamse Gewest, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen, voor een of meer gemeenten, voor een of meer provincies of voor het Vlaamse Gewest.
In dit artikel wordt onder intern digitaal dossierbehandelingssysteem ve staan: het digitale systeem waarmee de beslissingen van de bevoegde overheid worden voorbereid, genomen en afgehandeld.
```

### flemish-permit-decree-2014 p-75a23442e2d54ae00cf79261 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
§1. De vergunningstermijn van een milieuvergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit, wordt verlengd tot en met 31 december 2024 als voldaan is aan de volgende voorwaarden:
1° de vergunning heeft betrekking op een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt;
2° de vergunningstermijn is:
a) verstreken in 2021 of 2022 en er werd ten minste vóór de einddatum van de vergunning een hernieuwingsaanvraag ingediend waarover nog geen definitieve beslissing werd genomen;
b) verstreken of verstrijkt in de loop van 2023 of 2024;
3° er wordt een verzoek tot verlenging van de vergunningstermijn bij de bevoegde overheid, vermeld in paragraaf 2, ingediend, die daar uitdrukkelijk akte van neemt conform paragraaf 2, eerste lid;
4° het verzoek tot verlenging van de vergunningstermijn wordt ingediend uiterlijk op de dag voor het verstrijken van de lopende vergunningstermijn.
Voor de vergunningen waarvan de vergunningstermijn is verstreken voor de inwerkingtreding van dit artikel of waarvan de vergunningstermijn verstrijkt uiter¬lijk op 31 januari 2024, kan het verzoek, in afwijking van het eerste lid, alsnog ingediend worden tot uiterlijk 1 maart 2024.
In afwijking van het eerste lid wordt de vergunningstermijn van een milieu-vergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt en waarvan de vergunningstermijn al werd verlengd tot 31 december 2023, overeenkomstig artikel 394/2, zoals dat gold op de dag vóór de inwerkingtreding van het decreet van 22 december 2023 tot wijziging van het decreet van 25 april 2014 betreffende de omgevings¬vergunning, wat het invoeren van overgangsmaatregelen voor vergunningen in het kader van de Programmatische Aanpak Stikstof betreft, van rechtswege verlengd tot en met 31 december 2024.
```

### flemish-permit-government-decree-2015 p-9e1a160f714581b77db80b9a (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Het bevoegde bestuur onderzoekt de ontvankelijkheid en volledigheid van de vergunningsaanvraag.
De vergunningsaanvraag wordt onontvankelijk bevonden als het bevoegde bestuur bij het ontvankelijkheids- en volledigheidsonderzoek vaststelt dat de aanvraag strijdig is met de verplichtingen, vermeld in artikel 7, § 2, van het decreet van 25 april 2014.
Indien er een project-m.e.r.-screening is gevoegd bij de vergunningsaanvraag zijn de bepalingen van titel 3, hoofdstuk 2, van het m.e.r.-besluit van toepassing.
Het resultaat van het ontvankelijkheids- en volledigheidsonderzoek wordt conform artikel 40 van het decreet van 25 april 2014 meegedeeld.
```

### flemish-permit-government-decree-2015 p-229b4b0566810472f3d7fdc1 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Melding van stedenbouwkundige handelingen of de exploitatie van een ingedeelde inrichting of activiteit OV-07-20251201
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een melding verrichten voor de uitvoering van stedenbouwkundige handelingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit kunt u met dit formulier een melding verrichten voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit van klasse 3;
een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering een ingedeelde inrichting of activiteit van klasse 3 blijft;
de exploitatie van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een melding verrichten voor combinaties van de bovenstaande mogelijkheden.
De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend.
In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten).
Als een melding digitaal moet worden ingediend (via www.omgevingsloket.be) dan moet het analoog formulier niet worden ingevuld.
Hoe vult u dit formulier in?
De melding bestaat uit:
een hoofdformulier: dit meldingsformulier;
een nevenformulier: de addenda.
Als de melding betrekking heeft op stedenbouwkundige handelingen op verschillende locaties, beantwoordt u de vragen van onderdeel 2, 5, 6, 8, 9 en 10 voor elke locatie.
Als de melding betrekking heeft op verschillende ingedeelde inrichtingen of activiteiten, beantwoordt u de vragen van onderdeel 3, 4, 5, 7, 8 en 11 voor elke ingedeelde inrichting of activiteit.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij het formulier moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
Waar vindt u meer informatie over dit formulier?
```

### flemish-permit-government-decree-2015 p-d69ec717258dcd9637287594 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Meer informatie over dit formulier vindt u in de toelichtingsbijlage. U kunt de toelichtingsbijlage downloaden op www.omgevingsloket.be.
Deze gegevens kunnen worden opgeslagen in een of meer bestanden. Die bestanden kunnen zich bevinden bij de gemeente, bij de provincie, en ook bij de Vlaamse overheid. Ze worden gebruikt voor de behandeling van uw dossier. Ze kunnen ook gebruikt worden voor het opmaken van statistieken en voor wetenschappelijke doeleinden. U hebt het recht om uw gegevens in deze bestanden in te kijken en zo nodig de verbetering ervan aan te vragen.
```

### flemish-permit-government-decree-2015 p-825fd0b2601c75e4fd8f2f5d (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De elektronische gegevensuitwisseling via het omgevingsloket of het uitwisselingsplatform wordt beschouwd als een beveiligde zending als vermeld in artikel 2, eerste lid, 2°, c), van het decreet van 25 april 2014, op voorwaarde dat de gegevensuitwisseling verloopt conform deze titel.
Het departement kan de toegelaten formaten en de vereisten van de tekstdocumenten, bestanden, foto's en plannen bepalen.
```

### flemish-permit-government-decree-2015 p-b6677041dea1428e79672609 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket.
Op straffe van onvolledigheid van de aanvraag, het verzoek, de melding of het beroepschrift voldoen alle bestanden die verzonden worden, aan de vormelijke en technische vereisten, bepaald door het departement.
De statusvermelding op het omgevingsloket, met vermelding van datum en uur, geldt in voorkomend geval als :
1° de datum van indiening en ontvangst van de aanvragen, verzoeken of meldingen;
2° de datum van mededeling en ontvangst van de beslissing over aanvragen of verzoeken, vermeld in punt 1° ;
3° de datum van mededeling en ontvangst van de meldingsakte;
4° de datum van indiening van het administratieve beroep tegen beslissingen, vermeld in punt 2° ;
5° de datum van mededeling en ontvangst van de beslissing over beroepen, vermeld in punt 4°.
```

### flemish-permit-government-decree-2015 p-dc6660a88973b1c7f5d8e525 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De bevoegde overheid neemt rechtsgeldig een digitale beslissing.
De bevoegde overheid ondertekent een digitale beslissing rechtsgeldig conform de technische richtlijnen die het departement ter beschikking stelt.
```

### flemish-permit-government-decree-2015 p-6c6a36b30db567d42a2e1770 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De kwaliteitseisen waaruit voldoende kennis van de ruimtelijke ordening blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen stedenbouw, ruimtelijke ordening of ruimtelijke planning gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake ruimtelijke ordening hebben van minstens twee jaar.
De kwaliteitseisen waaruit voldoende kennis van het milieu blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen milieu gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake milieu hebben van minstens twee jaar.
```

### flemish-permit-government-decree-2015 p-2931f830d6ad47f466890cc0 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt het uitwisselingsplatform ter beschikking waarop de stukken en gegevens over de procedures, vermeld in het tweede lid, die conform dit besluit worden gestart, elektronisch uitgewisseld worden.
De procedures, vermeld in het eerste lid, betreffen :
1° ...;
2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;
3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;
4° de procedure tot bijstelling van de omgevingsvergunning in eerste en laatste aanleg, vermeld in artikel 82, 83, 85 en 86 van het voormelde decreet;
5° de procedure tot afwijking van de algemene en sectorale milieuvoorwaarden, vermeld in titel V, hoofdstuk IV, afdeling 3, van het DABM;
6° de procedure tot omzetting van de milieuvergunning van bepaalde duur in een omgevingsvergunning van onbepaalde duur, vermeld in artikel 390 van het decreet van 25 april 2014;
7° de meldingsprocedure, vermeld in artikel 97 en 98.
8° de procedure tot schorsing en opheffing van de omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 134 en 135
De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform.
```

### flemish-permit-government-decree-2015 p-210790d469a8215ad33e1a72 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt een omgevingsvergunningenregister ter beschikking waarin het digitale dossier wordt opgeslagen.
Het omgevingsvergunningenregister, vermeld in het eerste lid, omvat de databank van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten, vermeld in artikel 5.2.2 van het DABM.
```

### flemish-permit-decree-2014 p-68dc43fc54eb7879ec94127b (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

```text
§ 3. Het bijstellen van de omgevingsvergunning, vermeld in dit artikel, verloopt overeenkomstig de bepalingen van afdeling 4 en 5.
```

### flemish-permit-decree-2014 p-6f46bbba925346795895dd90 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

```text
§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:
1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;
2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;
3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;
4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;
5° als de kleinhandelsactiviteiten niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangen;
6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen.
De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend. De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend. Die overheid weigert de aanvraag van de verlenging alleen als:
1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;
2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften.
De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd.
Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie.
```

### flemish-permit-decree-2014 p-2cf5ce0b2338df0fb7bf02f0 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

```text
§ 2. De omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit vervalt van rechtswege in elk van de volgende gevallen:
1° als de exploitatie van de vergunde activiteit of inrichting meer dan vijf opeenvolgende jaren wordt onderbroken;
2° als de ingedeelde inrichting vernield is wegens brand of ontploffing veroorzaakt ten gevolge van de exploitatie;
3° als de exploitatie op vrijwillige basis volledig en definitief wordt stopgezet overeenkomstig de voorwaarden en de regels, vermeld in het decreet van 9 maart 2001 tot regeling van de vrijwillige, volledige en definitieve stopzetting van de productie van alle dierlijke mest, afkomstig van een of meerdere diersoorten, en de uitvoeringsbesluiten ervan. De Vlaamse Regering kan nadere regels bepalen voor de inkennisstelling van de stopzetting.
§ 2/1. De omgevingsvergunning voor het uitvoeren van kleinhandelsactiviteiten vervalt van rechtswege als de kleinhandelsactiviteiten meer dan vijf opeenvolgende jaren worden onderbroken.
§ 2/2. De omgevingsvergunning voor het wijzigen van de vegetatie vervalt van rechtswege als het wijzigen van de vegetatie niet binnen twee jaar na het verlenen van de definitieve omgevingsvergunning aanvangt.
```

### flemish-permit-decree-2014 p-b2c06420749bd1db6615ee92 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan. In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie, hetzij niet wordt opgeheven bij een in kracht van gewijsde gegane beslissing. De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel.
```

### flemish-permit-decree-2014 p-ee5bdd5c2b1652da4e1b9e70 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024.
```

### flemish-permit-decree-2014 p-2b4c22afa9172f5baf77c1bc (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
In dit decreet wordt verstaan onder:
1° aanvraag: de aanvraag, het verzoek of het ambtshalve initiatief waarmee een of een combinatie van de procedures, vermeld in artikel 15, wordt opgestart;
2° aanvrager: de vergunningsaanvrager, de verzoeker of het bestuursorgaan dat het ambtshalve initiatief heeft genomen, die een van de inhoudelijke elementen, vermeld in artikel 15, of een combinatie ervan willen verkrijgen;
3° analoge beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
4° beroepsindiener: de persoon die conform artikel 52 beroep instelt;
5° betrokken publiek: elke natuurlijke persoon of rechtspersoon, alsook elke vereniging, organisatie of groep met rechtspersoonlijkheid die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
6° beveiligde zending: een van de volgende betekeningswijzen:
a) een analoge beveiligde zending;
b) een digitale beveiligde zending;
7° DABM: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° definitieve beslissing: een beslissing waartegen geen georganiseerd administratief beroep meer kan worden ingesteld;
9° digitale beveiligde zending:
a) het opladen van een dossierstuk in het omgevingsloket;
b) elke andere betekeningswijze die de Vlaamse Regering toelaat, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° meldingsakte: het document waaruit blijkt dat de bevoegde overheid uitdrukkelijk of stilzwijgend akte heeft genomen van een melding;
11° MER: een milieueffectrapport over een project als vermeld in artikel 4.1.1, §1, 8°, van het DABM;
12° omgevingsbesluit: een beslissing over een aanvraag van een omgevingsvergunning op grond van een aanvraag tot wijziging van het vigerende plan van aanleg of ruimtelijk uitvoeringsplan voor een projectgebied als vermeld in ar- tikel 7.4.4/2 van de VCRO;
13° omgevingsloket: het digitale systeem dat Vlaanderen ter beschikking stelt om aanvragen, meldingen en beroepen in te dienen en te behandelen;
```

### flemish-permit-decree-2014 p-d91ce628abcbcabaf9203a23 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten.
Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte.
Als de gevallen, vermeld in paragraaf 1 of 2/1, alleen betrekking hebben op een gedeelte van de kleinhandelsactiviteiten, vervalt de omgevingsvergunning alleen voor dat gedeelte.
```

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-76e4c6d4c5ae51654ebc23b9 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan pas verleend worden na goedkeuring over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad overeenkomstig artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, dan wordt de omgevingsvergunning geweigerd.
```

### flemish-permit-decree-2014 p-8c9c0d4eed013ddfb5ec081b (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Als geen beslissing is genomen binnen de vastgestelde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
```

### flemish-permit-decree-2014 p-a77a479231826045aa2c6cc5 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-a3e48f4ba13b6778a0ebb9ff (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunningsaanvraag voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies na de stopzetting, geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-6c370962acb60aab9b1f43be (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Artikel 33, 34, 47 en 48 zijn van overeenkomstige toepassing op de beslissing.
```

### flemish-permit-decree-2014 p-5fa12f6fa730a830228e15f3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-9d6194507b1bd2ca50552488 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan in beroep pas verleend worden na de goedkeuring van de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad, met toepassing van artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, of als de Vlaamse Regering de beslissing heeft vernietigd met toepassing van artikel 31/1, wordt de omgevingsvergunning in beroep geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-3188a82876cc4636881d9417 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§8. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunning voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies, na de stopzetting geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-f9274dbbcf961708418b994e (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen.
De termijn gaat altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-0ed72058c13c007c47c4b1c8 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
In beroep kunnen wijzigingen aan de vergunningsaanvraag worden aangebracht. Daarbij kunnen ook gegevens of documenten aan het aanvraagdossier worden toegevoegd, of kunnen gegevens of documenten van het aanvraagdossier worden gewijzigd of vervangen.
Het openbaar onderzoek over de gewijzigde vergunningsaanvraag is niet vereist als aan de volgende voorwaarden is voldaan:
1° de wijzigingen doen geen afbreuk aan de bescherming van de mens of het milieu of de goede ruimtelijke ordening;
2° de wijzigingen komen tegemoet aan de adviezen of aan de standpunten, opmerkingen en bezwaren die tijdens het openbaar onderzoek zijn ingediend;
3° de wijzigingen brengen kennelijk geen schending van de rechten van derden met zich mee.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, kan de bevoegde overheid, vermeld in artikel 52, beslissen om over de gewijzigde vergunningsaanvraag een openbaar onderzoek te organiseren. In voorkomend geval wint ze het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 59, alsnog, dan wel een tweede keer in.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, en de bevoegde overheid geen openbaar onderzoek heeft georganiseerd over de gewijzigde vergunningsaanvraag, houdt deze overheid bij haar beslissing geen rekening met de wijzigingen aan de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-2390d1505751b65120a93aa3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:
1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;
2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd.
```

### flemish-permit-decree-2014 p-fa6f21db0e855a01bb7fcdb2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 64, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft en de gemeenteraad in de loop van de beroepsprocedure samengeroepen wordt met toepassing van artikel 65.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/1. Met behoud van de toepassing van paragraaf 2 wordt de beslissingstermijn op gemotiveerd verzoek van de vergunningsaanvrager eenmalig met zestig dagen verlengd.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/2. Met behoud van de toepassing van paragraaf 2 of paragraaf 2/1 wordt de beslissingstermijn van rechtswege opgeschort zolang de Vlaamse Regering geen beslissing heeft genomen over het georganiseerde administratieve beroep tegen de beslissing van de gemeenteraad, vermeld in artikel 31/1.
```

### flemish-permit-decree-2014 p-0f77dcbe07519063462cf1d1 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat het laatste beroep ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop het laatste beroep is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten, waarbij de meest recente datum geldt.
Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt het beroep of worden de beroepen geacht te zijn afgewezen en wordt de bestreden beslissing als definitief aanzien.
```

### flemish-permit-decree-2014 p-91bef2037fdc781c4c7f8a9b (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het college van burgemeester en schepenen of zijn omgevingsambtenaar is bevoegd voor de aktename van meldingsplichtige handelingen en de meldingsplichtige exploitatie of de weigering ervan.
Onverminderd artikel 5.2.1 van het DABM geldt de omgevingsvergunning als aktename voor dat deel van het project dat meldingsplichtig is als tegelijkertijd uitspraak wordt gedaan over de vergunningsaanvraag en de melding. In het geval de vergunning wordt geweigerd, wordt aan de melding geen verder gevolg gegeven.
```

### flemish-permit-decree-2014 p-aaf7a43a8c67347255d1795a (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:
1° artikel 5.4.3, § 3, van het DABM;
2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO.
De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:
1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;
2° dertig dagen in alle andere gevallen.
Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis. De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding.
Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd.
```

### flemish-permit-decree-2014 p-6013a581d810fb30d3308212 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd.
De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte.
```

### flemish-permit-decree-2014 p-46771a9dc3f2b05ce4723aa3 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. Er bestaan twee onderscheiden procedures voor het verlenen van de omgevingsvergunning in eerste administratieve aanleg, namelijk:
1° de gewone vergunningsprocedure, vermeld in afdeling 2;
2° de vereenvoudigde vergunningsprocedure, vermeld in afdeling 3.
```

### flemish-permit-decree-2014 p-486431e605800772d58b67e5 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De melding wordt per beveiligde zending bezorgd aan de bevoegde overheid, vermeld in artikel 107.
```

### flemish-permit-decree-2014 p-61b929ef99b3b85b3066adb3 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.
In afwijking van artikel 112 mag de exploitatie worden voortgezet.
```

### flemish-permit-decree-2014 p-2fee2248ac7d0e19526ef05a (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. De bevoegde overheid, vermeld in artikel 107, kan in de meldingsakte voorwaarden, met inbegrip van bijzondere milieuvoorwaarden, opleggen.
De bevoegde overheid, vermeld in artikel 107, kan ook tijdens de exploitatie bijzondere milieuvoorwaarden opleggen aan de exploitatie van de ingedeelde inrichting of activiteit. In dat geval bezorgt de bevoegde overheid haar beslissing daartoe per beveiligde zending aan de persoon die de melding heeft verricht.
```

### flemish-permit-decree-2014 p-988dc4c72408495f3856d134 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen die ingaat:
1° de dag na de datum van de betekening van de bestreden beslissing voor die personen of instanties aan wie de beslissing betekend wordt;
2° de dag na het verstrijken van de beslissingstermijn als de omgevingsvergunning in eerste administratieve aanleg stilzwijgend geweigerd wordt;
3° de dag na de eerste dag van de aanplakking van de bestreden beslissing in de overige gevallen.
```

### flemish-permit-decree-2014 p-e94f33cee78e11eff55837ee (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg.
In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:
1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;
2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;
3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst.
```

### flemish-permit-decree-2014 p-09737c60d8985ff9d9cdce5a (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het resultaat van het onderzoek, vermeld in artikel 57, wordt aan de beroepsindiener binnen een termijn van dertig dagen die ingaat de dag na de datum van de verzending van het beroepschrift per beveiligde zending meegedeeld.
De onvolledigheid of onontvankelijkheid heeft van rechtswege de stopzetting van de beroepsprocedure tot gevolg. De beslissing wordt ter kennis gebracht van:
1° de beroepsindiener;
2° de vergunningsaanvrager;
3° de deputatie als die in eerste administratieve aanleg de beslissing heeft genomen;
4° het college van burgemeester en schepenen.
```

### flemish-permit-decree-2014 p-b61ad2b39abea164f53e6f87 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
De Vlaamse Regering bepaalt de nadere regels voor de procedure in laatste administratieve aanleg.
```

### flemish-permit-decree-2014 p-07e8b00b06f43ccf494c63df (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu.
```

### flemish-permit-decree-2014 p-5d23a5c972c481915d0e78b4 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 2. Voor het verstrijken van de proefperiode neemt de vergunningverlenende overheid een beslissing over de verdere exploitatie van de ingedeelde inrichting of activiteit.
Als de bevoegde overheid, vermeld in artikel 15, geen beslissing neemt voor het verstrijken van de proefperiode, wordt de omgevingsvergunning geacht te zijn geweigerd.
Als de bevoegde overheid, vermeld in artikel 52, geen beslissing neemt voor het verstrijken van de proefperiode van een door haar verleende omgevingsvergunning op proef, wordt de bestreden beslissing uit eerste administratieve aanleg als definitief beschouwd.
```

